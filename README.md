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

## Deploy (Vercel)

1. Suba esta pasta como um repositório no GitHub.
2. Em [vercel.com](https://vercel.com) → *New Project* → importe o repo.
3. Framework: **Vite** (detectado automaticamente). Build: `npm run build`, output: `dist`.

Estrutura:

```
src/
  components/   Nav, Hero, About, Projects, Stack, Contact, Footer, Icons, ui
  data/         site.ts (textos/contatos)  ·  projects.ts (projetos)
  App.tsx       monta as seções
  index.css     Tailwind + estilos globais
```
