# 🌌 Nexus Learn - Project Manifest

## 🎯 Visão do Produto
O Nexus Learn não é apenas um LMS (Learning Management System), mas um **Ecossistema de Aprendizado Cognitivo**. O objetivo é transformar a educação passiva (assistir vídeos) em aprendizado ativo (construir conhecimento).

## 🚀 Diferenciais Não-Genéricos
1. **Knowledge Graph (Grafo de Conhecimento):** Em vez de listas de aulas, o usuário vê um mapa mental interativo de dependências de conhecimento.
2. **AI-Powered Active Recall:** O sistema gera automaticamente flashcards e quizzes baseados na transcrição dos vídeos e notas do aluno.
3. **Focus Rooms:** Salas de estudo virtuais com timer Pomodoro sincronizado e chat de suporte mútuo.
4. **Adaptive Learning Path:** A IA identifica onde o aluno está falhando nos testes e sugere "pontes de conhecimento" (revisões específicas).

## 🛠 Stack Tecnológica Proposta
- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Framer Motion (Animações), Zustand (Estado), React Flow (Para o Grafo de Conhecimento).
- **Backend:** Node.js com NestJS (Arquitetura Modular), TypeScript, PostgreSQL (Prisma ORM), Redis (Cache/Filas).
- **AI Service:** Python (FastAPI), LangChain, OpenAI API / Llama 3, Pinecone (Vector Database para busca semântica em cursos).
- **Infra:** Docker, GitHub Actions (CI/CD), Vercel (Frontend), AWS/DigitalOcean (Backend/AI).

## 👥 Squad & Responsabilidades
- **Product Architect:** UX/UI, Gamificação, Regras de Negócio.
- **Frontend Master:** Implementação de UI, Grafos, Performance.
- **Backend Engineer:** API, Banco de Dados, Segurança, Infra.
- **AI Scientist:** LLMs, Algoritmos de Recomendação, RAG (Retrieval Augmented Generation).
- **QA/DevSecOps:** Testes, CI/CD, Segurança.

## 📅 Roadmap de Desenvolvimento
- [ ] **Sprint 1: Fundação** (Arquitetura, Auth, Base de Dados).
- [ ] **Sprint 2: Core Learning** (Player de Vídeo, Notas, Estrutura de Curso).
- [ ] **Sprint 3: Cognitive Layer** (Grafo de Conhecimento, IA Flashcards).
- [ ] **Sprint 4: Social & Gamification** (XP, Badges, Focus Rooms).
- [ ] **Sprint 5: Polishing & Scaling** (Performance, Beta Testing).
