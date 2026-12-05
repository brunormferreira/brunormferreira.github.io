---
title: 'React Architecture for Long-Term Products'
description: 'Domain boundaries, predictable state, and an explicit data layer: a practical guide to scaling React across multiple squads.'
date: '2026-07-23'
category: 'React'
tags:
  - React
  - Architecture
  - Scalability
  - Frontend
draft: false
---

## Scaling React is about boundaries, not components

After a few years maintaining React applications with multiple squads, one conclusion becomes clear: the problem is rarely the number of components. The problem is the lack of explicit boundaries between screen, domain, and data access.

When everything can import everything, each feature becomes a mini-monolith. The build gets slow, tests become brittle, and nobody knows where a business rule actually lives.

This post describes a feature-first structure I have used in long-term products and that works well for distributed teams.

## Folder structure

A simple, predictable structure:

```text
src/
├─ app/
│  ├─ providers/        # QueryClient, theme, i18n, auth
│  └─ routes/           # route composition
├─ features/
│  └─ checkout/
│     ├─ components/    # feature-specific UI
│     ├─ hooks/         # orchestration and local state
│     ├─ api/           # queries and mutations
│     ├─ checkout.page.tsx
│     └─ checkout.types.ts
├─ entities/            # core models and rules
└─ shared/
   ├─ ui/               # internal design system
   ├─ lib/              # pure utilities
   └─ api/              # HTTP client, interceptors
```

The golden rule: **dependencies point inward**.

```text
app → features → entities → shared
```

If `shared` imports from `features`, the boundary is broken. If one feature imports another feature's page, you probably need a component in `shared/ui` or a use case in `entities`.

## The page is an orchestrator

A page is not the place for business rules or loose `fetch` calls. It composes hooks, loading states, and presentation components.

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

Notice what the page **does not** do: it does not know HTTP details, format prices, or validate tax rules. It only decides what to render from the state it received.

## An explicit data layer

Every external call goes through the feature's API module. This gives you a single place for error handling, authentication, caching, and data contracts.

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

Components do not import `httpClient`. If the API changes from REST to GraphQL or a BFF, the change stays inside `api/`.

## Where each piece of state should live

One of the decisions that most reduces complexity is choosing the smallest possible scope for state.

| State | Where to keep it | Example |
| --- | --- | --- |
| Ephemeral UI | local `useState` | open modal, active tab |
| Navigation/filter | URL (search params) | `?tag=react&page=2` |
| Server data | React Query/SWR | order list |
| Session/theme | Context or store | logged-in user, dark mode |

Global state should be the exception, not the default. If data can be derived, derive it. If it can live in the URL, keep it there: you get deep links, back/forward, and sharing for free.

## The design system as a boundary

`shared/ui` should be dumb: it receives props, emits events, and knows nothing about the domain. A `Button` does not know what "checkout" means; a `MoneyInput` may format currency, but it should not fetch exchange rates.

This separation lets you swap component libraries, apply themes, and test visuals without dragging business rules along.

## Tests by layer

- **Pure functions** (`shared/lib`, `entities`): fast unit tests, no React.
- **Hooks and features**: integration tests with Testing Library, mocking only the `api/` layer.
- **Critical journeys**: Playwright/Cypress on the real user path.

The common mistake is testing everything through the UI. That makes the suite slow and coupled to markup details. Test the rule where it lives.

## Anti-patterns that charge interest later

- A 600-line page with `useEffect` for everything and inline `fetch`.
- Global state for modals, hover, or tabs.
- `shared` importing from `features`.
- Duplicated types between API and screen without a single contract.
- E2E tests covering what a unit test could solve.

## Checklist to evolve without getting stuck

- [ ] Does the feature have a folder with page, components, hooks, and api?
- [ ] Does the page only orchestrate?
- [ ] Does no component import the HTTP client directly?
- [ ] Is state in the smallest possible scope?
- [ ] Does `shared` know nothing about the domain?
- [ ] Do critical journeys have E2E coverage?

Architecture is not a diagram in Notion. It is the set of constraints that stops the next developer from making a bad decision without noticing. The more explicit those constraints are, the longer the product can scale without a rewrite.
