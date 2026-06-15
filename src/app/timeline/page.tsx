import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Agent Development Timeline",
  description: "The evolution of AI Agents from 2022 to 2026 — key milestones, breakthroughs, and paradigm shifts.",
};

interface TimelineEvent {
  year: string;
  quarter: string;
  title: string;
  description: string;
  impact: "revolutionary" | "major" | "significant";
}

const events: TimelineEvent[] = [
  { year: "2022", quarter: "Q4", title: "ChatGPT Launch", description: "OpenAI releases ChatGPT, demonstrating conversational AI at scale. This sparks the AI Agent revolution by showing LLMs can maintain coherent multi-turn conversations.", impact: "revolutionary" },
  { year: "2023", quarter: "Q1", title: "ReAct Pattern Published", description: "The ReAct paper (Reasoning + Acting) establishes the foundational pattern for AI Agents — combining chain-of-thought reasoning with tool use in an iterative loop.", impact: "revolutionary" },
  { year: "2023", quarter: "Q1", title: "LangChain Explosion", description: "LangChain gains massive adoption as the first mainstream agent framework, providing chains, tools, memory, and agent abstractions.", impact: "major" },
  { year: "2023", quarter: "Q2", title: "Function Calling Becomes Standard", description: "OpenAI introduces function calling, establishing the standard interface between LLMs and tools. Anthropic and Google follow with similar APIs.", impact: "revolutionary" },
  { year: "2023", quarter: "Q2", title: "AutoGen & Multi-Agent Research", description: "Microsoft releases AutoGen, pioneering multi-agent conversation frameworks. Stanford publishes Generative Agents simulating human behavior.", impact: "major" },
  { year: "2023", quarter: "Q3", title: "RAG Goes Mainstream", description: "Retrieval-Augmented Generation becomes the standard pattern for knowledge-grounded AI applications. Vector databases (Pinecone, Weaviate, Chroma) see explosive growth.", impact: "major" },
  { year: "2023", quarter: "Q4", title: "Claude 2 & GPT-4 Turbo", description: "Anthropic and OpenAI release more capable models with larger context windows (100K-200K tokens), enabling more complex agent workflows.", impact: "significant" },
  { year: "2024", quarter: "Q1", title: "CrewAI & Agent Frameworks Mature", description: "CrewAI introduces role-based multi-agent systems. LangGraph brings graph-based workflows to agent orchestration. The agent framework ecosystem diversifies.", impact: "major" },
  { year: "2024", quarter: "Q2", title: "Claude 3.5 Sonnet & GPT-4o", description: "Next-generation models with improved reasoning, tool use, and multimodal capabilities. Agents become significantly more reliable.", impact: "significant" },
  { year: "2024", quarter: "Q2", title: "SWE-bench & Agent Evaluation", description: "SWE-bench establishes benchmarks for coding agents. Agent evaluation becomes a critical discipline — measuring task success, not just output quality.", impact: "major" },
  { year: "2024", quarter: "Q3", title: "Anthropic: Building Effective Agents", description: "Anthropic publishes their definitive guide to agent architectures, establishing best practices for augmented LLMs, workflows, and autonomous agents.", impact: "major" },
  { year: "2024", quarter: "Q4", title: "MCP Protocol Announced", description: "Anthropic announces the Model Context Protocol (MCP) — an open standard for connecting AI models to tools and data sources. 'USB for AI tools.'", impact: "revolutionary" },
  { year: "2025", quarter: "Q1", title: "Claude Code & Coding Agents", description: "Anthropic releases Claude Code, a terminal-based coding agent. Cursor, GitHub Copilot, and other AI coding tools transform software development.", impact: "revolutionary" },
  { year: "2025", quarter: "Q1", title: "Vibe Coding Trend", description: "Andrej Karpathy coins 'Vibe Coding' — programming by describing intent in natural language. A paradigm shift in how software is built.", impact: "major" },
  { year: "2025", quarter: "Q1", title: "Computer Use Capability", description: "Anthropic introduces Computer Use — agents that can see screens, click buttons, and operate GUIs. Any software a human can use, an agent can use.", impact: "revolutionary" },
  { year: "2025", quarter: "Q2", title: "A2A Protocol (Google)", description: "Google launches the Agent-to-Agent (A2A) protocol — enabling different AI agents to discover and collaborate across frameworks. 'HTTP for agents.'", impact: "revolutionary" },
  { year: "2025", quarter: "Q2", title: "MCP Ecosystem Explosion", description: "MCP servers proliferate — GitHub, Slack, databases, file systems, and hundreds of services get MCP connectors. The tool ecosystem becomes universal.", impact: "major" },
  { year: "2025", quarter: "Q2", title: "Claude 4 & Gemini 2.5", description: "Next-generation models with extended thinking, improved tool use, and native multimodal capabilities push agent reliability to new levels.", impact: "significant" },
  { year: "2025", quarter: "Q3", title: "Agent Ops Emerges", description: "Agent observability, evaluation, and cost management become production necessities. LangSmith, Arize, and Braintrust lead the Agent Ops tooling space.", impact: "major" },
  { year: "2025", quarter: "Q3", title: "Context Engineering Discipline", description: "Context engineering is recognized as the most important skill in AI development — more impactful than model selection or prompt engineering alone.", impact: "major" },
  { year: "2026", quarter: "Q1", title: "Multi-Agent Production Systems", description: "Enterprise multi-agent systems move from prototype to production. Agents collaborate across departments, vendors, and frameworks using A2A and MCP.", impact: "major" },
  { year: "2026", quarter: "Q1", title: "Agent-Native Applications", description: "A new class of applications built agent-first — where agents are the primary interface, not bolted onto existing software.", impact: "revolutionary" },
];

const impactColor: Record<string, string> = {
  revolutionary: "bg-red-100 text-red-700 border-red-300",
  major: "bg-blue-100 text-blue-700 border-blue-300",
  significant: "bg-gray-100 text-gray-700 border-gray-300",
};

const impactLabel: Record<string, string> = {
  revolutionary: "🔥 Revolutionary",
  major: "⚡ Major",
  significant: "📌 Significant",
};

export default function TimelinePage() {
  // Group by year
  const years = Array.from(new Set(events.map((e) => e.year)));

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">AI Agent Development Timeline</h1>
      <p className="text-gray-600 mb-12">
        The evolution of AI Agents from 2022 to 2026 — key milestones, breakthroughs, and paradigm shifts that shaped the field.
      </p>

      <div className="space-y-16">
        {years.map((year) => (
          <div key={year}>
            <h2 className="text-2xl font-bold text-primary-600 mb-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold">
                {year.slice(2)}
              </span>
              {year}
            </h2>
            <div className="relative border-l-2 border-primary-200 ml-5 space-y-8">
              {events
                .filter((e) => e.year === year)
                .map((event, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-primary-500 border-2 border-white" />
                    <div className={`rounded-xl border p-5 ${impactColor[event.impact]}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-semibold text-gray-500">{event.year} {event.quarter}</span>
                        <span className="text-xs font-medium">{impactLabel[event.impact]}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                      <p className="mt-2 text-sm text-gray-700">{event.description}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-bold mb-3">📊 Key Trends</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-white p-4 border border-gray-200">
            <h3 className="font-semibold text-sm mb-2">🔧 Tool Integration</h3>
            <p className="text-xs text-gray-600">From custom integrations (2023) → Function Calling standard (2023) → MCP protocol (2024) → Universal tool ecosystem (2025)</p>
          </div>
          <div className="rounded-lg bg-white p-4 border border-gray-200">
            <h3 className="font-semibold text-sm mb-2">🤝 Agent Collaboration</h3>
            <p className="text-xs text-gray-600">Single agents (2023) → Multi-agent frameworks (2024) → A2A cross-framework protocol (2025) → Production multi-agent systems (2026)</p>
          </div>
          <div className="rounded-lg bg-white p-4 border border-gray-200">
            <h3 className="font-semibold text-sm mb-2">💻 Coding Agents</h3>
            <p className="text-xs text-gray-600">Code completion (2023) → Inline generation (2024) → Terminal agents (2025) → Vibe Coding paradigm (2025)</p>
          </div>
          <div className="rounded-lg bg-white p-4 border border-gray-200">
            <h3 className="font-semibold text-sm mb-2">🏭 Production Readiness</h3>
            <p className="text-xs text-gray-600">Demos (2023) → Evaluation frameworks (2024) → Agent Ops tooling (2025) → Enterprise deployment (2026)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
