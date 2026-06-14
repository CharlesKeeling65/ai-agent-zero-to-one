# Framework Comparison

Detailed comparison of major AI Agent frameworks for the learning platform.

## Comparison Table

| Framework | Positioning | Best For | Core Features | Strengths | Weaknesses | Difficulty | Stage | Docs | GitHub |
|-----------|-------------|----------|---------------|-----------|------------|------------|-------|------|--------|
| LangChain | General LLM framework | Complex LLM applications | Chains, agents, memory, tools, callbacks | Huge ecosystem, many integrations, active community | Abstraction overhead, breaking changes | Intermediate | 3-5 | [Docs](https://python.langchain.com/docs) | [GitHub](https://github.com/langchain-ai/langchain) |
| LangGraph | Agent orchestration | Stateful agent workflows | Graph-based flow, persistence, human-in-the-loop | Cycles, state management, streaming | Newer ecosystem, steeper learning curve | Intermediate | 5-6 | [Docs](https://langchain-ai.github.io/langgraph) | [GitHub](https://github.com/langchain-ai/langgraph) |
| LlamaIndex | Data framework | RAG applications | Data connectors, indexing, querying, routers | Best-in-class RAG, many data loaders | Less general-purpose than LangChain | Intermediate | 5 | [Docs](https://docs.llamaindex.ai) | [GitHub](https://github.com/run-llama/llama_index) |
| CrewAI | Multi-agent orchestration | Agent teams and roles | Role-based agents, tasks, delegation, tools | Simple API, easy setup, good docs | Less flexible for complex workflows | Beginner | 6 | [Docs](https://docs.crewai.com) | [GitHub](https://github.com/crewAIInc/crewAI) |
| AutoGen | Multi-agent conversations | Complex agent interactions | Code execution, group chat, teaching, human proxy | Microsoft backing, very flexible, code execution | Verbose configuration, complex setup | Advanced | 6-7 | [Docs](https://microsoft.github.io/autogen) | [GitHub](https://github.com/microsoft/autogen) |
| OpenAI Agents SDK | OpenAI-native agents | OpenAI model users | Tool use, handoffs, tracing, guardrails | Official support, clean API, built-in tracing | OpenAI models only | Beginner | 2-3 | [Docs](https://openai.github.io/openai-agents-python) | [GitHub](https://github.com/openai/openai-agents-python) |
| Claude Code | Coding agent | Software engineering | CLI, MCP, autonomous coding, file editing | Deep code understanding, multi-file editing | CLI-only, requires Anthropic API | Intermediate | 8 | [Docs](https://docs.anthropic.com) | [GitHub](https://github.com/anthropics/claude-code) |
| Browser-use | Web automation | Browser tasks | Visual understanding, real browser, multi-tab | Simple API, visual grounding, active dev | Niche use case, browser dependency | Beginner | 8 | [Docs](https://github.com/browser-use/browser-use) | [GitHub](https://github.com/browser-use/browser-use) |
| OpenHands | Software engineering | Full-stack development | Code generation, debugging, deployment, sandboxing | Comprehensive, sandboxed execution | Complex setup, resource intensive | Advanced | 8 | [Docs](https://docs.all-hands.dev) | [GitHub](https://github.com/All-Hands-AI/OpenHands) |

## Detailed Framework Profiles

### LangChain
- **Positioning**: The most popular general-purpose LLM application framework
- **Key Innovation**: Chain-of-call abstraction connecting LLMs, tools, and data
- **Ecosystem**: LangSmith (observability), LangGraph (agent workflows), LangServe (deployment)
- **When to Use**: Building complex LLM applications with multiple components
- **Learning Path**: Start here if new to agent development

### LangGraph
- **Positioning**: Stateful, graph-based agent orchestration built on LangChain
- **Key Innovation**: Cyclic graphs allowing agents to loop, branch, and persist state
- **Ecosystem**: Part of LangChain ecosystem, integrates with LangSmith
- **When to Use**: Building agents with complex control flow and state management
- **Learning Path**: Learn after LangChain basics

### LlamaIndex
- **Positioning**: Data framework specifically designed for LLM applications over private data
- **Key Innovation**: Abstractions for ingesting, indexing, and querying diverse data sources
- **Ecosystem**: LlamaHub (data loaders), LlamaParse (document parsing)
- **When to Use**: Building RAG applications over custom data
- **Learning Path**: Learn alongside or after LangChain

### CrewAI
- **Positioning**: Multi-agent orchestration with role-based agent teams
- **Key Innovation**: Simple role-task-delegation model for multi-agent systems
- **Ecosystem**: Growing community, enterprise features
- **When to Use**: Building teams of specialized agents that collaborate
- **Learning Path**: Learn after single-agent fundamentals

### AutoGen
- **Positioning**: Microsoft's framework for multi-agent conversations
- **Key Innovation**: Agent teaching and code execution in sandboxed environments
- **Ecosystem**: AutoGen Studio (no-code), AutoGen Bench (benchmarks)
- **When to Use**: Complex multi-agent scenarios requiring code execution
- **Learning Path**: Advanced multi-agent systems

## Recommendations by Use Case

### Learning First Agent Framework
**LangChain** — largest community, most tutorials, transferable concepts.

### Building RAG Applications
**LlamaIndex** — purpose-built for data retrieval and indexing.

### Multi-Agent Systems
**CrewAI** for simplicity, **AutoGen** for advanced use cases.

### Coding Agents
**Claude Code** for terminal workflows, **OpenHands** for full IDE experience.

### Browser Automation
**Browser-use** — simple API, visual understanding, active development.

### Production Deployment
**LangGraph** with LangSmith for monitoring and debugging.
