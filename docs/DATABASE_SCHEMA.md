# 🗄️ Database Schema - Nexus Learn

## 核心 (Core Concept)
Diferente de plataformas lineares, o Nexus usa um sistema de **Nós de Conhecimento**. Um curso é um conjunto de nós interconectados.

## Tabelas Principais

### 1. Users
- `id`: UUID (PK)
- `email`: String (Unique)
- `password_hash`: String
- `username`: String
- `xp`: Integer (Gamificação)
- `level`: Integer
- `avatar_url`: String
- `created_at`: Timestamp

### 2. KnowledgeNodes (O "Coração" do Sistema)
- `id`: UUID (PK)
- `title`: String
- `content_type`: Enum (VIDEO, ARTICLE, QUIZ, PROJECT)
- `content_url`: String
- `difficulty`: Enum (BEGINNER, INTERMEDIATE, ADVANCED)
- `estimated_time`: Integer (Minutes)
- `course_id`: UUID (FK)

### 3. NodeDependencies (Para o Grafo)
- `parent_node_id`: UUID (FK)
- `child_node_id`: UUID (FK)
- `dependency_type`: Enum (HARD_REQUIREMENT, RECOMMENDED)
- *Explicação: Define que para liberar o Nó B, o aluno deve completar o Nó A.*

### 4. UserProgress
- `user_id`: UUID (FK)
- `node_id`: UUID (FK)
- `status`: Enum (LOCKED, AVAILABLE, COMPLETED)
- `completion_date`: Timestamp
- `score`: Float

### 5. Flashcards (AI Generated)
- `id`: UUID (PK)
- `node_id`: UUID (FK)
- `question`: Text
- `answer`: Text
- `ai_confidence`: Float
- `user_difficulty_rating`: Integer (1-5, para Spaced Repetition/Anki)

### 6. StudyRooms
- `id`: UUID (PK)
- `room_name`: String
- `current_pomodoro_state`: Enum (FOCUS, SHORT_BREAK, LONG_BREAK)
- `active_users_count`: Integer
