---
title: 'Como construí a feature de posts deste portfólio'
description: 'Markdown no build, índice tipado e filtros por URL: os bastidores de um blog estático em Angular sem CMS.'
date: '2026-07-24'
category: 'Angular'
tags:
  - Angular
  - Markdown
  - SEO
  - DX
  - Frontend
draft: false
---

## O requisito: escrever em Markdown e não pagar por um CMS

Este portfólio precisava de uma área de posts sem banco de dados, sem painel administrativo e sem dependência de serviço externo. A regra era simples: escrever um arquivo `.md`, dar `git push`, e o post aparecer no site com SEO, RSS e sitemap.

A solução foi tratar o conteúdo como parte do build. O Angular consome um índice tipado gerado a partir dos arquivos Markdown, e a publicação acontece junto com o deploy.

## Estrutura de conteúdo

Cada locale tem sua própria pasta:

```text
public/posts/
├─ pt-br/
│  └─ 2026-12-05-github-pages-angular.md
└─ en-us/
   └─ 2026-12-05-github-pages-angular.md
```

Posts com o mesmo slug em locales diferentes são traduções um do outro. Se não houver tradução para o locale ativo, o detalhe do post cai para qualquer versão disponível.

O frontmatter é validado no build:

```yaml
---
title: 'Deploy de Angular no GitHub Pages'
description: 'Um guia prático de build e deploy.'
date: '2026-12-05'
category: 'DevOps'
tags:
  - GitHub Pages
  - Angular
  - CI/CD
draft: false
---
```

## Pipeline: ler, validar, gerar

O script `scripts/generate-posts-index.mjs` roda no `prestart` e no `prebuild`. Ele usa um leitor compartilhado (`scripts/lib/posts.mjs`) que:

1. percorre `public/posts/<locale>/`;
2. normaliza CRLF para LF;
3. extrai o frontmatter com `gray-matter`;
4. deriva o slug do nome do arquivo;
5. devolve o corpo já limpo.

Depois, o gerador valida cada post:

- `title`, `description` e `category` não vazios;
- `date` no formato `YYYY-MM-DD`;
- `tags` como array;
- corpo Markdown não vazio;
- slugs únicos por locale.

Se algo falhar, o build para com todos os erros listados. Isso evita publicar um post quebrado ou sem metadados de SEO.

## Índice tipado, sem runtime de Markdown no cliente

O resultado é um arquivo TypeScript gerado:

```ts
export const POSTS: ReadonlyArray<Post> = [
  {
    slug: '2026-12-05-github-pages-angular',
    locale: 'pt-br',
    title: 'Deploy de Angular no GitHub Pages',
    description: 'Um guia prático de build e deploy.',
    publishedAt: '2026-12-05',
    category: 'DevOps',
    tags: ['GitHub Pages', 'Angular', 'CI/CD'],
    content: '## ...',
    readTimeMinutes: 6,
  },
];
```

O cliente importa `POSTS` diretamente. Não há `fetch` de Markdown, nem parser em runtime, nem estado de carregamento para o conteúdo. O bundle paga apenas o custo do HTML renderizado.

## Filtros na URL, não em estado global

A lista de posts filtra por categoria ou tag usando o query param `?tag=`. Com `withComponentInputBinding`, o Angular liga o parâmetro diretamente a um `input()`:

```ts
readonly tag = input<string>();

readonly activeFilter = computed(() => {
  const raw = this.tag()?.trim().toLowerCase();
  if (!raw) return 'all';
  return this.filterOptions().find((o) => o.toLowerCase() === raw) ?? 'all';
});
```

Vantagens: deep link, botão voltar do navegador funcionando e zero estado duplicado. A fonte da verdade é a URL.

## i18n sem biblioteca

O locale é um `signal` persistido em `localStorage`, com fallback para o idioma do navegador. Os textos de interface ficam num catálogo tipado:

```ts
const UI_STRINGS = {
  'pt-br': { all: 'todos', minRead: 'min de leitura', copy: 'copiar' },
  'en-us': { all: 'all', minRead: 'min read', copy: 'copy' },
} as const;
```

Datas são formatadas com `Intl.DateTimeFormat` e `timeZone: 'UTC'` para evitar o clássico bug de um dia a menos.

## SEO gerado da mesma fonte

Sitemap e RSS não são mantidos à mão. O script `scripts/generate-sitemap-rss.mjs` lê os mesmos posts publicados e gera:

- `public/sitemap.xml` com uma URL por slug (traduções compartilham a mesma URL);
- `public/feed.xml` com os posts em inglês, ordenados por data.

Como o `lastBuildDate` do RSS é derivado da data do post mais recente, regenerar sem mudanças produz diff zero.

Além disso, cada página de detalhe atualiza `title`, `description`, Open Graph e canonical via `MetaService`.

## Trade-offs

- **Prós:** conteúdo versionado, revisão em PR, build reproduzível, zero CMS, SEO estático.
- **Contras:** publicar exige rebuild; não há agendamento nativo (dá para usar uma `date` futura e filtrar); edição não é para pessoas não técnicas.

Para um portfólio e um blog técnico, o trade-off vale. Para uma redação com dezenas de editores, provavelmente não.

## Como publicar um post

```bash
pnpm run post:new -- "Deploy de Angular no GitHub Pages" --locale pt-br
pnpm run posts:generate
pnpm run seo:generate
pnpm start
```

O primeiro comando cria o arquivo com frontmatter, data de hoje e `draft: true`. Preencha `description`, `category` e `tags`, escreva o conteúdo e mude para `draft: false`. Os dois comandos seguintes atualizam o índice, o sitemap e o RSS. No deploy, o workflow repete a geração antes do build para garantir que nada fique desatualizado.
