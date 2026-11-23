# 🚀 Estratégia de Gamificação: Nexus Learn
**Visão do Product Architect**

A gamificação do Nexus Learn não é apenas sobre "pontos e medalhas", mas sobre a aplicação de **Psicologia Cognitiva** e **Teoria do Fluxo (Flow)** para transformar o aprendizado em um processo dopaminérgico e viciante. O objetivo é transformar a aquisição de conhecimento em uma jornada de exploração de um mapa (Grafo de Conhecimento).

---

## 1. Sistema de Experiência (XP)
O XP é a métrica de esforço e progresso. Ele é dividido em duas categorias para evitar que o usuário "farme" pontos sem aprender.

### 1.1. XP de Progressão (Hard XP)
Ganhos através da superação de desafios cognitivos.
- **Conclusão de Nó (Tópico):** Ganho base ao finalizar a leitura/estudo de um nó do grafo.
- **Domínio de Conceito:** Ganho ao acertar 100% de um quiz de validação de um nó.
- **Conexão Ativa:** XP bônus ao criar manualmente uma conexão entre dois nós distantes do grafo (estímulo ao pensamento lateral).

### 1.2. XP de Consistência (Soft XP)
Ganhos através de hábitos (Retention Loops).
- **Daily Streak:** Bônus multiplicador de XP para quem estuda 3+ dias seguidos.
- **Deep Work Session:** XP por tempo de foco ininterrupto (Pomodoro integrado).

**Fórmula de Ganho Sugerida:**
`XP = (Dificuldade do Nó × Peso do Curso) + Bônus de Velocidade/Consistência`

---

## 2. Arquitetura de Níveis (Progresso Vertical)
Os níveis não são apenas números, eles representam a **Maturidade Cognitiva** do usuário dentro da plataforma.

| Nível | Título | Status Psicológico | Benefício Desbloqueado |
| :--- | :--- | :--- | :--- |
| 1-10 | **Aprendiz** | Curiosidade Inicial | Acesso a trilhas básicas |
| 11-30 | **Explorador** | Busca por Padrões | Possibilidade de criar conexões no grafo |
| 31-60 | **Especialista** | Domínio Técnico | Acesso a "Nós Avançados" (Hidden Nodes) |
| 61-90 | **Mestre** | Síntese de Conhecimento | Mentorar novos usuários (Ganho de XP por ajuda) |
| 91+ | **Arquiteto** | Transcendência | Customização total do Grafo de Conhecimento |

**Curva de Progressão:** Exponencial. O salto do nível 1 para o 2 é rápido (gratificação instantânea), enquanto o salto do 80 para o 81 exige a maestria de clusters inteiros do grafo.

---

## 3. Badges e o Grafo de Conhecimento (Conquistas Espaciais)
Diferente de medalhas genéricas, as Badges do Nexus Learn são **âncoras geográficas** no Grafo de Conhecimento.

### 3.1. Badges de Cluster (Domínio de Área)
Atreladas ao preenchimento de clusters específicos no grafo.
- **Exemplo:** Se o usuário domina todos os nós de "Lógica de Programação" e "Estrutura de Dados", ele desbloqueia a Badge `Fundamentos de CS`.
- **Visual:** A Badge aparece como um "Selo de Ouro" sobre o cluster no mapa visual.

### 3.2. Badges de Conexão (Interdisciplinaridade)
Premiam a capacidade de ligar áreas distintas.
- **Exemplo:** Conectar um nó de "Psicologia" a um nó de "UX Design" desbloqueia a Badge `Designer Empático`.
- **Gatilho:** Ocorre quando o usuário cria ou valida uma aresta (link) entre dois clusters diferentes.

### 3.3. Badges de Desafio (Performance)
- **Speedrunner:** Completar um cluster em tempo recorde.
- **Deep Diver:** Explorar todos os sub-nós (detalhes profundos) de um tópico complexo.

---

## 4. Loop de Engajamento (The Core Loop)
1. **Gatilho:** Notificação de novo "Nó" disponível ou streak em risco.
2. **Ação:** Estudo do conteúdo $\rightarrow$ Validação via Quiz $\rightarrow$ Conexão no Grafo.
3. **Recompensa:** Ganho de XP $\rightarrow$ Barra de Nível sobe $\rightarrow$ Badge de Cluster brilha no Mapa.
4. **Investimento:** O usuário agora vê o "buraco" no seu mapa e sente a necessidade psicológica de preenchê-lo (Efeito Zeigarnik).

---
*Documento criado para a visão estratégica do Nexus Learn. Revisões devem focar em equilíbrio de economia de XP e UX de visualização do grafo.*
