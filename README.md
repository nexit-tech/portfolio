# Portfólio — Nathan Rodrigues

Portfólio pessoal (single-page) de **Nathan Rodrigues** — Desenvolvedor Full-Stack · [nexit.tech](https://github.com/nexit-tech).

Feito com **React + Vite + TypeScript + Tailwind CSS**.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4200
```

## Build de produção

```bash
npm run build    # gera ./dist
npm run preview  # pré-visualiza o build
```

## Onde editar o conteúdo

Sem mexer em componente — só nos dados:

| Arquivo | O que controla |
|---|---|
| `src/data/site.ts` | Nome, cargo, bio, **contatos** (email, GitHub, LinkedIn, WhatsApp), stats e stack |
| `src/data/projects.ts` | Lista de projetos (título, descrição, tags, links de repo e "ao vivo") |

> **Opcional:** preencher `linkedin` em `src/data/site.ts` para ativar o botão do LinkedIn (enquanto vazio, ele não aparece). Email, GitHub e WhatsApp já estão preenchidos.

## Deploy (Railway)

Já vem configurado (`railway.json` + script `start`). No [railway.app](https://railway.app):

1. *New Project* → *Deploy from GitHub repo* → escolha `nexit-tech/portfolio`.
2. Railway detecta o `railway.json`: build `npm run build`, start `serve -s dist` (escuta na `$PORT` dele).
3. Em *Settings → Networking*, gere um domínio público. Pronto — cada `git push` re-deploya sozinho.

> Imagens ficam no Cloudflare R2 (ver `src/cdn.ts`), então o deploy é leve.

Estrutura:

```
src/
  components/   Nav, Hero, About, Projects, Stack, Contact, Footer, Icons, ui
  data/         site.ts (textos/contatos)  ·  projects.ts (projetos)
  App.tsx       monta as seções
  index.css     Tailwind + estilos globais
```
