# Content Specification

## Learning Roadmap — 9 Stages

### Stage 0: Prerequisites
- Python basics (variables, functions, loops)
- API fundamentals (HTTP, JSON, REST)
- Command line basics
- Optional: JavaScript basics

### Stage 1: LLM and Agent Basics
- What is an LLM (tokens, context window, temperature)
- What is an AI Agent
- Agent vs Chatbot
- How LLMs generate text
- The completion API

### Stage 2: Tool Use and Function Calling
- What is Tool Use
- Function Calling mechanism
- Defining tools / functions
- Tool selection logic
- Error handling in tool calls

### Stage 3: ReAct and Planning
- ReAct pattern (Thought / Action / Observation)
- Chain-of-Thought reasoning
- Planning strategies (task decomposition)
- Multi-step problem solving

### Stage 4: Memory and Reflection
- Short-term memory (conversation history)
- Long-term memory (vector store, summaries)
- Reflection patterns
- Self-correction and retry

### Stage 5: RAG Agent
- What is RAG
- Document loading and parsing
- Chunking strategies
- Embedding models
- Vector search
- Agentic RAG (agent decides when to retrieve)

### Stage 6: Multi-Agent Workflow
- Multi-Agent architectures (hierarchical, peer, swarm)
- Role-based agents (researcher, writer, reviewer)
- Task decomposition and delegation
- Agent communication protocols
- Coordination and orchestration

### Stage 7: Agent Engineering and Deployment
- Evaluation metrics and benchmarks
- Guardrails and safety measures
- Human-in-the-loop patterns
- Production deployment considerations
- Monitoring and observability

### Stage 8: Real Applications and Evaluation
- Coding agents (Claude Code, Cursor, Devin)
- Research agents
- Browser agents
- Enterprise workflow agents
- Case studies and lessons learned

## Core Concept Pages (Minimum 15)

Each concept page MUST include:

1. **Definition** — Clear, one-paragraph explanation
2. **Why It Matters** — Why a developer should care
3. **Mental Model** — Analogy or visualization to build intuition
4. **Typical Use Cases** — 2-3 concrete scenarios
5. **Minimal Example** — Code snippet or pseudo-code
6. **Common Misunderstandings** — 2-3 pitfalls to avoid
7. **Further Reading** — Links to official docs, papers, tutorials

### Required Concepts

| # | Concept | Stage | Difficulty |
|---|---------|-------|------------|
| 1 | What is an AI Agent | 1 | Beginner |
| 2 | Agent vs Chatbot | 1 | Beginner |
| 3 | Tool Use | 2 | Beginner |
| 4 | Function Calling | 2 | Beginner |
| 5 | Planning | 3 | Intermediate |
| 6 | Memory | 4 | Intermediate |
| 7 | Reflection | 4 | Intermediate |
| 8 | RAG | 5 | Intermediate |
| 9 | Agentic RAG | 5 | Intermediate |
| 10 | Multi-Agent Systems | 6 | Advanced |
| 11 | MCP (Model Context Protocol) | 6 | Advanced |
| 12 | Context Engineering | 7 | Advanced |
| 13 | Evaluation | 7 | Advanced |
| 14 | Human-in-the-loop | 7 | Intermediate |
| 15 | Guardrails | 7 | Intermediate |

## Practice Modules (Minimum 5)

Each practice module MUST include:

- **Learning Goals** — What the student will learn
- **Prerequisites** — Required knowledge and setup
- **File Structure** — Files in the example directory
- **Setup** — How to install and configure
- **Full Code** — Complete, runnable code
- **Run Command** — Exact command to execute
- **Expected Output** — What the student should see
- **Common Errors** — Troubleshooting guide
- **Next Extensions** — How to extend the exercise

### Required Practices

| # | Module | Stage | Difficulty |
|---|--------|-------|------------|
| 1 | Minimal LLM Chatbot | 1 | Beginner |
| 2 | Tool-using Agent | 2 | Beginner |
| 3 | ReAct Agent | 3 | Intermediate |
| 4 | RAG Agent | 5 | Intermediate |
| 5 | Multi-Agent Workflow | 6 | Advanced |

## AI Agent Development History Page

Cover the evolution:

1. Traditional AI Agents (rule-based, expert systems)
2. Reinforcement Learning Agents (game-playing, robotics)
3. LLM-based Agents (2022+)
4. ReAct and Chain-of-Thought (2022)
5. Tool Use / Function Calling (2023)
6. AutoGPT / BabyAGI wave (2023)
7. Framework era: LangChain, LlamaIndex (2023)
8. Multi-Agent: AutoGen, CrewAI (2023-2024)
9. Coding Agents: Claude Code, Cursor, Devin (2024-2025)
10. Browser Agents, Research Agents (2024-2025)
11. Agentic RAG, Long-running Agents (2025)

## Framework Comparison Table

Compare at least 8 frameworks across:

| Column | Description |
|--------|-------------|
| Framework | Name |
| Positioning | What it's for |
| Best For | Ideal use case |
| Core Features | Key capabilities |
| Strengths | Advantages |
| Weaknesses | Limitations |
| Learning Difficulty | Beginner/Intermediate/Advanced |
| Recommended Stage | When to learn it |
| Official Docs | URL |
| GitHub | URL |

## Resource Library Structure

Each resource entry:

```
Title: string
URL: string
Type: tutorial | video | paper | github | course | docs
Difficulty: beginner | intermediate | advanced
Stage: stage-0 through stage-8
Description: one-line summary
Beginner Friendly: yes/no
```

## Application Area Pages

Each application page covers:

1. **What It Is** — Definition and scope
2. **Why Agent Fits** — Why AI agents are suited for this domain
3. **Typical Architecture** — How these systems are built
4. **Representative Tools/Products** — Real-world examples
5. **Limitations** — Current challenges
6. **Future Direction** — Where this is heading

### Required Application Areas

- Coding Agent
- Research Agent
- Data Analysis Agent
- Browser Agent
- Personal Assistant
- Enterprise Workflow Agent
- Customer Support Agent
- Document Processing Agent
