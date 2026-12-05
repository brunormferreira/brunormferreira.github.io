// Auto-generated — do not edit manually.
// Run: pnpm run posts:generate

import { Post } from '../posts.models';

export const POSTS: ReadonlyArray<Post> = [
  {
    "slug": "2026-07-24-feature-posts",
    "locale": "pt-br",
    "title": "Feature de Posts no Portfolio",
    "description": "Criando uma area dedicada de posts com Angular 19, filtro por categoria/tag e fluxo Markdown-first.",
    "publishedAt": "2026-07-24",
    "category": "Angular",
    "tags": [
      "Angular",
      "Arquitetura",
      "Standalone",
      "DX",
      "Frontend"
    ],
    "content": "## Arquitetura Angular em escala\n\nQuando um projeto Angular comeca pequeno, e comum colocar tudo em poucos componentes.\nPara escalar com seguranca, vale adotar uma arquitetura em camadas:\n\n- **UI Layer**: componentes focados em exibicao e interacao\n- **Feature Layer**: paginas e fluxos por dominio\n- **Data Layer**: services para acesso a API e mapeamento de dados\n- **Shared Layer**: diretivas, pipes e utilitarios reutilizaveis\n\n### Decisoes praticas para manter qualidade\n\n- Preferir componentes standalone para reduzir acoplamento\n- Usar lazy loading por rota para melhorar tempo de carregamento\n- Centralizar contratos de dados com tipos fortes\n- Separar estado local (component) de estado compartilhado (service/store)\n\nCom essa base, o time ganha previsibilidade para crescer sem virar um monolito dificil de manter.",
    "readTimeMinutes": 1
  },
  {
    "slug": "2026-07-24-feature-posts",
    "locale": "en-us",
    "title": "Posts Feature in the Portfolio",
    "description": "Building a dedicated posts area with Angular 19, category/tag filtering, and a Markdown-first workflow.",
    "publishedAt": "2026-07-24",
    "category": "Angular",
    "tags": [
      "Angular",
      "Architecture",
      "Standalone",
      "DX",
      "Frontend"
    ],
    "content": "## Angular architecture at scale\n\nWhen an Angular project starts small, it's common to pack everything into a few components.\nTo scale safely, adopting a layered architecture pays off:\n\n- **UI Layer**: components focused on rendering and interaction\n- **Feature Layer**: pages and flows organized by domain\n- **Data Layer**: services for API access and data mapping\n- **Shared Layer**: directives, pipes, and reusable utilities\n\n### Practical decisions to maintain quality\n\n- Prefer standalone components to reduce coupling\n- Use per-route lazy loading to improve load time\n- Centralize data contracts with strong types\n- Separate local state (component) from shared state (service/store)\n\nWith this foundation, the team gains predictability to grow without turning the codebase into a hard-to-maintain monolith.",
    "readTimeMinutes": 1
  },
  {
    "slug": "2026-07-23-react-architecture-playbook",
    "locale": "pt-br",
    "title": "Arquitetura React para produtos de longo prazo",
    "description": "Principios de organizacao para React em projetos com multiplas squads e roadmap continuo.",
    "publishedAt": "2026-07-23",
    "category": "React",
    "tags": [
      "React",
      "Arquitetura",
      "Escalabilidade",
      "Frontend"
    ],
    "content": "## Arquitetura React em contexto real\n\nEm React, escalar nao e apenas criar mais componentes. O principal e definir limites claros entre responsabilidade de tela, logica de dominio e acesso a dados.\n\nUma estrutura simples e eficiente:\n\n- **app/**: bootstrap, providers globais, rotas\n- **features/**: casos de uso por dominio\n- **entities/**: modelos e regras centrais\n- **shared/**: componentes base, hooks utilitarios e libs internas\n\n### Boas praticas para evitar retrabalho\n\n- Tratar pagina como orquestradora e nao como deposito de regra\n- Encapsular chamadas HTTP em camada de client/service\n- Evitar estado global para tudo; manter estado perto de onde e usado\n- Definir convencoes de naming e estrutura desde o inicio\n\nEssa abordagem facilita onboard, manutencao e evolucao sem quebrar a experiencia do usuario.",
    "readTimeMinutes": 1
  },
  {
    "slug": "2026-07-23-react-architecture-playbook",
    "locale": "en-us",
    "title": "React Architecture for Long-Term Products",
    "description": "Organization principles for React in projects with multiple squads and a continuous roadmap.",
    "publishedAt": "2026-07-23",
    "category": "React",
    "tags": [
      "React",
      "Architecture",
      "Scalability",
      "Frontend"
    ],
    "content": "## React architecture in a real context\n\nIn React, scaling is not just about creating more components. The key is defining clear boundaries between screen responsibility, domain logic, and data access.\n\nA simple and effective structure:\n\n- **app/**: bootstrap, global providers, routes\n- **features/**: use cases organized by domain\n- **entities/**: core models and business rules\n- **shared/**: base components, utility hooks, and internal libraries\n\n### Best practices to avoid rework\n\n- Treat the page as an orchestrator, not a rule dump\n- Encapsulate HTTP calls in a client/service layer\n- Avoid global state for everything; keep state close to where it's used\n- Define naming and structure conventions from the start\n\nThis approach simplifies onboarding, maintenance, and evolution without breaking the user experience.",
    "readTimeMinutes": 1
  }
];
