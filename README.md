<div align="center">

# Nexus Learn

**Um ecossistema de aprendizado cognitivo — transforme estudo passivo em construção ativa de conhecimento.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-orange)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](./LICENSE)

</div>

---

## 📖 Sobre

O **Nexus Learn** propõe ir além de um LMS tradicional: em vez de uma lista linear de aulas, o conteúdo é organizado como um **Grafo de Conhecimento** — um mapa interativo de nós e dependências que mostra *o que* estudar, *em que ordem* e *por quê*. A meta é converter consumo passivo (assistir vídeos) em aprendizado ativo (construir e conectar conhecimento).

A visão do produto, descrita em `docs/`, prevê quatro pilares: o **Knowledge Graph**, o **Active Recall com IA** (geração automática de flashcards e quizzes a partir de transcrições e notas), as **Focus Rooms** (salas de estudo com Pomodoro sincronizado) e as **Trilhas Adaptativas**, nas quais a IA identifica lacunas e sugere "pontes de conhecimento". A estratégia de gamificação também está documentada, com XP, níveis, badges ancoradas em clusters do grafo e um *core loop* de engajamento.

**Importante — estágio atual:** este é um projeto em fase inicial. O que existe hoje no repositório é a **fundação**: documentação de visão e arquitetura, um *schema* de banco de dados em Prisma, o *scaffold* do front-end (Next.js) e componentes de UI ainda não integrados à aplicação. As pastas `ai-service/` e `tests/` estão vazias e grande parte das tecnologias citadas na documentação (NestJS, Redis, FastAPI, LangChain, Pinecone, Docker) é **proposta**, não implementada. Este README descreve com honestidade o que está presente e o que é planejado.

O público-alvo são alunos e profissionais que buscam um estudo mais estruturado e visual, e desenvolvedores interessados em construir uma plataforma de aprendizado com IA.

## ✨ Funcionalidades

**Implementado nesta base:**

- **Monorepo** com separação clara entre `frontend/`, `backend/`, `ai-service/`, `docs/` e `tests/`.
- **Schema de banco (Prisma/PostgreSQL)** com os modelos centrais do produto: `User`, `KnowledgeNode`, `NodeDependency`, `UserProgress`, `Flashcard` e `StudyRoom`, além dos enums de tipo de conteúdo, dificuldade, dependência, progresso e estado de Pomodoro.
- **Front-end Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4**, gerado a partir do `create-next-app` e pronto para desenvolvimento.
- **Componente de grafo** (`KnowledgeGraph.tsx`) com nós customizados animados (React Flow + Framer Motion) e tema escuro com efeitos de vidro.
- **Componente de layout** (`RootLayout.tsx`) com cabeçalho fixo em glassmorphism e iluminação ambiente.
- **Documentação de produto**: `docs/PROJECT_MANIFEST.md` (visão, diferenciais, stack, roadmap), `docs/DATABASE_SCHEMA.md` (modelo de dados) e `docs/GAMIFICATION_STRATEGY.md` (economia de XP, níveis, badges e loop de engajamento).

**Planejado (roadmap):**

- Auth e base de dados (Sprint 1).
- Player de vídeo, notas e estrutura de curso (Sprint 2).
- Grafo de Conhecimento e flashcards com IA (Sprint 3).
- XP, badges e Focus Rooms (Sprint 4).
- Performance, testes e beta (Sprint 5).

## 🛠️ Tecnologias

**Presentes no repositório:**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

**Propostas na documentação (ainda não implementadas):**

![NestJS](https://img.shields.io/badge/NestJS-proposto-E0234E?logo=nestjs&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-proposto-DC382D?logo=redis&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-proposto-009688?logo=fastapi&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-proposto-2496ED?logo=docker&logoColor=white)

## 📁 Estrutura do projeto

```
nexus-learn/
├── frontend/                     # Next.js 16 (App Router) + React 19 + Tailwind v4
│   ├── src/app/                  # layout.tsx, page.tsx, globals.css
│   ├── src/components/
│   │   ├── knowledge/KnowledgeGraph.tsx   # Grafo com React Flow + Framer Motion
│   │   └── layout/RootLayout.tsx          # Cabeçalho e layout visual
│   ├── src/lib/utils.ts          # Helper cn() (clsx + tailwind-merge)
│   ├── next.config.ts            # Turbopack + cacheComponents
│   └── package.json
├── backend/                      # Node + Prisma (em construção)
│   ├── prisma/schema.prisma      # Modelos e enums do banco
│   ├── .env.example              # Modelo da DATABASE_URL
│   └── package.json
├── ai-service/                   # Serviço de IA (vazio — planejado)
├── docs/                         # Visão, schema e gamificação
│   ├── PROJECT_MANIFEST.md
│   ├── DATABASE_SCHEMA.md
│   └── GAMIFICATION_STRATEGY.md
├── tests/                        # Testes (vazio — planejado)
└── .gitignore
```

## 🚀 Como rodar localmente

Requer **Node.js** e **PostgreSQL**.

### Front-end

```bash
cd frontend
npm install
npm run dev
```

A aplicação fica disponível em **http://localhost:3000**.

Outros comandos disponíveis:

```bash
npm run build   # build de produção
npm run start   # servir o build
npm run lint    # ESLint
```

### Backend (banco de dados)

O backend já tem o schema Prisma definido; para preparar o banco:

```bash
cd backend
npm install prisma @prisma/client       # o Prisma ainda não está declarado em package.json
npx prisma migrate dev                  # cria as tabelas a partir de prisma/schema.prisma
```

> **Observações honestas de estado atual:** o *scaffold* do front-end ainda exibe a página padrão do `create-next-app`, e os componentes em `src/components/` (que usam `reactflow`, `framer-motion`, `clsx` e `tailwind-merge`) **ainda não estão integrados** nem têm essas dependências declaradas no `package.json`. O `backend/package.json` também ainda não lista o Prisma. Trate tudo isso como trabalho em andamento.

## ⚙️ Configuração

Variáveis de ambiente do backend (veja `backend/.env.example`):

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | String de conexão do PostgreSQL usada pelo Prisma |

Formato esperado: `postgresql://<usuario>:<senha>@<host>:<porta>/<banco>?schema=public`.

## 📄 Licença

Distribuído sob a **Licença MIT**. Veja [`LICENSE`](./LICENSE).
