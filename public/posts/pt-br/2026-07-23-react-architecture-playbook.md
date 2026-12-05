---
title: 'Arquitetura React para produtos de longo prazo'
description: 'Fronteiras por domínio, estado previsível e uma camada de dados explícita: um guia prático para escalar React com múltiplos squads.'
date: '2026-07-23'
category: 'React'
tags:
  - React
  - Arquitetura
  - Escalabilidade
  - Frontend
draft: false
---

## Escalar React é sobre fronteiras, não sobre componentes

Depois de alguns anos mantendo aplicações React com múltiplos squads, uma conclusão fica clara: o problema raramente é a quantidade de componentes. O problema é a ausência de fronteiras explícitas entre tela, domínio e acesso a dados.

Quando tudo pode importar tudo, cada feature vira um mini-monolito. O build fica lento, os testes ficam frágeis e ninguém sabe onde uma regra de negócio realmente vive.

Este post descreve uma estrutura feature-first que usei em produtos de longo prazo e que funciona bem com times distribuídos.

## Estrutura de pastas

Uma estrutura simples e previsível:

```text
src/
├─ app/
│  ├─ providers/        # QueryClient, tema, i18n, auth
│  └─ routes/           # composição das rotas
├─ features/
│  └─ checkout/
│     ├─ components/    # UI específica da feature
│     ├─ hooks/         # orquestração e estado local
│     ├─ api/           # queries e mutations
│     ├─ checkout.page.tsx
│     └─ checkout.types.ts
├─ entities/            # modelos e regras centrais
└─ shared/
   ├─ ui/               # design system interno
   ├─ lib/              # utilitários puros
   └─ api/              # client HTTP, interceptors
```

A regra de ouro: **dependências apontam para dentro**.

```text
app → features → entities → shared
```

Se `shared` importa de `features`, a fronteira quebrou. Se uma feature importa a página de outra feature, provavelmente falta um componente em `shared/ui` ou um caso de uso em `entities`.

## A página é orquestradora

Página não é lugar de regra de negócio nem de `fetch` solto. Ela compõe hooks, estados de carregamento e componentes de apresentação.

```tsx
// features/checkout/checkout.page.tsx
export function CheckoutPage() {
  const { data: cart, isLoading } = useCart();
  const { mutate, isPending, error } = useSubmitOrder();

  if (isLoading) return <CheckoutSkeleton />;
  if (!cart) return <EmptyCart />;

  return (
    <CheckoutLayout
      summary={<OrderSummary cart={cart} />}
      form={
        <CheckoutForm
          defaultValues={cart}
          isSubmitting={isPending}
          error={error}
          onSubmit={mutate}
        />
      }
    />
  );
}
```

Repare no que a página **não** faz: não conhece detalhes de HTTP, não formata preço, não valida regra fiscal. Ela só decide o que renderizar com o estado que recebeu.

## Camada de dados explícita

Toda chamada externa passa por um módulo de API da feature. Isso dá um lugar único para tratar erro, autenticação, cache e contrato de dados.

```ts
// features/checkout/api/checkout.api.ts
import { httpClient } from '@/shared/api/http-client';
import type { Cart, OrderPayload } from '../checkout.types';

export async function getCart(): Promise<Cart> {
  return httpClient.get('/cart');
}

export async function submitOrder(payload: OrderPayload): Promise<void> {
  await httpClient.post('/orders', payload);
}
```

```ts
// features/checkout/api/checkout.queries.ts
export function useSubmitOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
```

Componentes não importam `httpClient`. Se um dia a API mudar de REST para GraphQL ou BFF, a mudança fica concentrada em `api/`.

## Onde cada estado deve viver

Uma das decisões que mais reduz complexidade é escolher o menor escopo possível para o estado.

| Estado | Onde guardar | Exemplo |
| --- | --- | --- |
| UI efêmera | `useState` local | modal aberto, aba ativa |
| Navegação/filtro | URL (search params) | `?tag=react&page=2` |
| Dados do servidor | React Query/SWR | lista de pedidos |
| Sessão/tema | Context ou store | usuário logado, dark mode |

Estado global deve ser exceção, não padrão. Se o dado pode ser derivado, derive. Se pode ficar na URL, deixe na URL: ganha deep link, voltar/avançar e compartilhamento de graça.

## Design system como fronteira

`shared/ui` deve ser burro: recebe props, emite eventos, não conhece domínio. Um `Button` não sabe o que é "checkout"; um `MoneyInput` pode até saber formatar moeda, mas não deve buscar a cotação.

Essa separação permite trocar a biblioteca de componentes, aplicar tema e testar visualmente sem arrastar regra de negócio.

## Testes por camada

- **Funções puras** (`shared/lib`, `entities`): testes unitários rápidos, sem React.
- **Hooks e features**: testes de integração com Testing Library, mockando apenas a camada `api/`.
- **Fluxos críticos**: Playwright/Cypress no caminho real do usuário.

O erro comum é testar tudo pela UI. Isso deixa a suíte lenta e acoplada a detalhes de markup. Teste a regra onde ela vive.

## Anti-patterns que cobram caro depois

- Página com 600 linhas, `useEffect` para tudo e `fetch` inline.
- Estado global para modal, hover ou aba.
- `shared` importando de `features`.
- Tipos duplicados entre API e tela sem contrato único.
- Teste E2E cobrindo o que um teste de unidade resolveria.

## Checklist para evoluir sem travar

- [ ] A feature tem uma pasta com página, componentes, hooks e api?
- [ ] A página só orquestra?
- [ ] Nenhum componente importa o client HTTP diretamente?
- [ ] O estado está no menor escopo possível?
- [ ] `shared` não conhece domínio?
- [ ] Os fluxos críticos têm teste E2E?

Arquitetura não é um diagrama no Notion. É o conjunto de restrições que impede o próximo desenvolvedor de tomar uma decisão ruim sem perceber. Quanto mais explícitas forem essas restrições, mais tempo o produto escala sem reescrever tudo.
