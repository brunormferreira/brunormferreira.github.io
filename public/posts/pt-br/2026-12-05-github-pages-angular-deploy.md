---
title: 'Deploy de Angular no GitHub Pages: guia prático'
description: 'Do base href ao fallback de SPA e GitHub Actions: um passo a passo para publicar uma aplicação Angular no GitHub Pages.'
date: '2026-12-05'
category: 'DevOps'
tags:
  - GitHub Pages
  - Angular
  - GitHub Actions
  - CI/CD
  - Deploy
draft: false
---

## O que o GitHub Pages faz (e o que não faz)

GitHub Pages serve arquivos estáticos. Ele não executa Node, não roda servidor e não faz rewrite de rotas. Isso é suficiente para uma SPA Angular, desde que você resolva dois pontos: o `base href` e o fallback de rotas.

## Site de projeto vs. site de usuário

- **Site de usuário/organização** (`usuario.github.io`): publicado na raiz, `base href="/"`.
- **Site de projeto** (`usuario.github.io/repo`): publicado em subpasta, `base href="/repo/"`.

Errar isso é a causa número um de tela branca com erros 404 nos arquivos JS e CSS.

## 1. Build com o base href correto

Para um site de projeto:

```bash
pnpm exec ng build --configuration production --base-href /meu-repo/
```

Se preferir fixar no `angular.json`:

```json
{
  "configurations": {
    "production": {
      "baseHref": "/meu-repo/"
    }
  }
}
```

Em Angular 19 com o builder `application`, a saída fica em `dist/<projeto>/browser`. Nos exemplos abaixo, `cv` é o nome do projeto deste portfólio; troque pelo nome do seu.

## 2. Fallback de SPA

O GitHub Pages procura um arquivo real para cada URL. Ao atualizar `/posts/meu-post`, ele não encontra nada e devolve 404. A solução é copiar o `index.html` para `404.html`:

```bash
cp dist/cv/browser/index.html dist/cv/browser/404.html
```

O Angular Router assume a rota depois que o `index.html` carrega. Para rotas realmente inexistentes, sua rota `**` mostra a página 404 interna.

## 3. Desative o Jekyll

O Pages tenta processar o site com Jekyll e ignora arquivos que começam com `_` ou pastas específicas. Um arquivo vazio `.nojekyll` na raiz do artefato desliga isso:

```bash
touch dist/cv/browser/.nojekyll
```

## 4. Automatize com GitHub Actions

O jeito mais confiável é publicar via Actions, sem commitar a pasta `dist`. O workflow abaixo é o mesmo usado neste portfólio:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '22'

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - run: pnpm install --frozen-lockfile
      - run: pnpm run posts:generate
      - run: pnpm run seo:generate

      - name: Build
        shell: bash
        run: |
          OWNER="${{ github.repository_owner }}"
          REPO="${{ github.event.repository.name }}"

          if [ "$REPO" = "$OWNER.github.io" ]; then
            BASE_HREF="/"
          else
            BASE_HREF="/$REPO/"
          fi

          pnpm exec ng build --configuration production --base-href "$BASE_HREF"

      - run: cp dist/cv/browser/index.html dist/cv/browser/404.html
      - run: touch dist/cv/browser/.nojekyll

      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist/cv/browser

  deploy:
    environment:
      name: github-pages
      url: ${{ github.event.repository.homepage }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
```

Os pontos que costumam quebrar:

- `permissions` precisa de `pages: write` e `id-token: write`.
- O job de deploy precisa de `environment: github-pages`.
- O `path` do artifact deve ser a pasta que contém o `index.html` (no Angular 19, `dist/<projeto>/browser`).
- Use `--frozen-lockfile` para builds reproduzíveis.

## 5. Ative o Pages no repositório

Em **Settings → Pages**, selecione **Source: GitHub Actions**. Depois do primeiro push na `main`, acompanhe o run em **Actions**. A URL aparece no ambiente `github-pages`.

## Domínio customizado

Com um domínio próprio:

1. Crie um arquivo `CNAME` no artefato com o domínio (ex.: `www.seudominio.com`).
2. Configure o DNS: `CNAME` para `usuario.github.io` ou registros `A` para os IPs do Pages.
3. Em **Settings → Pages**, informe o domínio e ative **Enforce HTTPS**.

## Troubleshooting

| Sintoma | Causa provável | Correção |
| --- | --- | --- |
| Tela branca e 404 nos `.js` | `base href` errado | Use `--base-href /repo/` |
| 404 ao atualizar rota | falta `404.html` | Copie o `index.html` |
| CSS/imagens faltando | caminhos absolutos sem base | Use caminhos relativos ou `base href` correto |
| Deploy falha com 403 | permissões do workflow | Adicione `pages: write` e `id-token: write` |
| Site antigo no ar | cache/CDN | Verifique o run e force refresh |
| Jekyll ignorando arquivos | falta `.nojekyll` | Crie o arquivo no artefato |

## Checklist

- [ ] `base href` correto para o tipo de site
- [ ] `404.html` gerado a partir do `index.html`
- [ ] `.nojekyll` presente
- [ ] Workflow com permissões de Pages
- [ ] Source configurado como GitHub Actions
- [ ] HTTPS ativado (e CNAME, se houver domínio próprio)

Com esses passos, o deploy vira consequência do `git push`: build, artifact e publicação sem branch `gh-pages` e sem `dist` versionado.
