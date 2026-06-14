# Research Specification

## Research Methodology

### Priority Order

1. **Official documentation** — highest authority
2. **GitHub repositories** — README, releases, issues
3. **Academic papers** — arXiv, conferences
4. **Video courses** — DeepLearning.AI, YouTube, Bilibili
5. **Technical blogs** — reputable engineering blogs
6. **Community tutorials** — cross-reference with official docs

### Source Quality Criteria

- Author credibility (company, known practitioner)
- Publication date (prefer 2024+ for rapidly evolving topics)
- Accuracy (cross-reference with official docs)
- Clarity (beginner-friendly explanations)

## Topics to Cover

### Frameworks and Tools

| Topic | Key Sources |
|-------|-------------|
| LangChain | langchain.com, GitHub |
| LangGraph | langchain-ai.github.io/langgraph, GitHub |
| LlamaIndex | docs.llamaindex.ai, GitHub |
| CrewAI | docs.crewai.com, GitHub |
| AutoGen | microsoft.github.io/autogen, GitHub |
| OpenAI Agents SDK | GitHub openai/openai-agents-python |
| Claude Code | Anthropic docs, GitHub |
| MCP | modelcontextprotocol.io, GitHub |
| Browser-use | GitHub browser-use/browser-use |
| OpenHands | GitHub All-Hands-AI/OpenHands |
| AutoGPT | GitHub Significant-Gravitas/AutoGPT |

### Concepts and Patterns

| Topic | Key Papers/Sources |
|-------|--------------------|
| ReAct | arxiv:2210.03629 |
| Tool Use / Function Calling | OpenAI docs, Anthropic docs |
| Agentic RAG | Survey papers, LlamaIndex docs |
| Multi-Agent Systems | AutoGen papers, CrewAI docs |
| Evaluation | Agent benchmarks, survey papers |
| Context Engineering | Anthropic blog, community posts |

## Required Output Files

All research output goes to `docs/research/`:

### source-map.md

Master index of all sources. Format:

```
| Source | URL | Type | Difficulty | Stage | Notes |
```

### framework-comparison.md

Detailed comparison table. Format:

```
| Framework | Positioning | Best For | Core Features | Strengths | Weaknesses | Difficulty | Stage | Docs | GitHub |
```

### tutorial-resources.md

Curated tutorials. Format:

```
| Title | URL | Platform | Difficulty | Stage | Description |
```

### video-resources.md

Video courses and talks. Format:

```
| Title | Platform | URL | Duration | Difficulty | Description |
```

### papers-and-surveys.md

Academic papers. Format:

```
| Title | Authors | Year | URL | Significance |
```

### github-projects.md

Open source projects. Format:

```
| Project | URL | Stars | Language | Description |
```

## Handling Unavailable Search

If Web Search is not available:

1. **Do not stop development** — continue with known information
2. **Mark uncertain entries** — add `(Needs verification when web access is available)` to entries that could not be cross-referenced
3. **Use built-in knowledge** — prefer well-known, established sources
4. **Verify later** — when search becomes available, verify and update

## Research Completion Criteria

Research is complete when:

- [ ] source-map.md has at least 30 entries
- [ ] framework-comparison.md covers at least 8 frameworks
- [ ] tutorial-resources.md has at least 15 entries
- [ ] video-resources.md has at least 8 entries
- [ ] papers-and-surveys.md has at least 8 entries
- [ ] github-projects.md has at least 10 entries
- [ ] All entries have URL, type, difficulty, and stage
- [ ] Entries without web verification are marked accordingly
