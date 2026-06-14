import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Framework Comparison",
  description: "Compare major AI Agent frameworks side by side",
};

const frameworks = [
  {
    name: "LangChain",
    positioning: "General-purpose LLM framework",
    bestFor: "Building complex LLM applications with chains and agents",
    strengths: "Huge ecosystem, many integrations, active community",
    weaknesses: "Abstraction overhead, steep learning curve",
    difficulty: "Intermediate",
    stage: "3-5",
    github: "https://github.com/langchain-ai/langchain",
  },
  {
    name: "LangGraph",
    positioning: "Stateful agent orchestration",
    bestFor: "Complex multi-step agent workflows with cycles",
    strengths: "Graph-based workflow, persistence, human-in-the-loop",
    weaknesses: "Newer, smaller ecosystem than LangChain",
    difficulty: "Intermediate",
    stage: "5-6",
    github: "https://github.com/langchain-ai/langgraph",
  },
  {
    name: "LlamaIndex",
    positioning: "Data framework for LLM applications",
    bestFor: "RAG and knowledge-intensive applications",
    strengths: "Best-in-class RAG, data connectors, structured extraction",
    weaknesses: "Less general-purpose than LangChain",
    difficulty: "Intermediate",
    stage: "5",
    github: "https://github.com/run-llama/llama_index",
  },
  {
    name: "CrewAI",
    positioning: "Multi-agent orchestration",
    bestFor: "Teams of specialized agents collaborating",
    strengths: "Simple API, role-based agents, easy to start",
    weaknesses: "Less flexible for complex workflows",
    difficulty: "Beginner",
    stage: "6",
    github: "https://github.com/crewAIInc/crewAI",
  },
  {
    name: "AutoGen",
    positioning: "Multi-agent conversation framework",
    bestFor: "Complex multi-agent conversations and code execution",
    strengths: "Microsoft backing, code execution, flexible",
    weaknesses: "Complex setup, verbose configuration",
    difficulty: "Advanced",
    stage: "6-7",
    github: "https://github.com/microsoft/autogen",
  },
  {
    name: "OpenAI Agents SDK",
    positioning: "Official OpenAI agent framework",
    bestFor: "Building agents with OpenAI models",
    strengths: "Official support, clean API, tool use built-in",
    weaknesses: "OpenAI-only, less flexible",
    difficulty: "Beginner",
    stage: "2-3",
    github: "https://github.com/openai/openai-agents-python",
  },
  {
    name: "Claude Code",
    positioning: "CLI-based coding agent",
    bestFor: "Software engineering tasks via terminal",
    strengths: "Deep code understanding, MCP support, autonomous",
    weaknesses: "CLI-only, requires Anthropic API",
    difficulty: "Intermediate",
    stage: "8",
    github: "https://github.com/anthropics/claude-code",
  },
  {
    name: "Browser-use",
    positioning: "Web browsing agent",
    bestFor: "Automating browser tasks with AI",
    strengths: "Simple API, visual understanding, real browser",
    weaknesses: "Niche use case, speed limitations",
    difficulty: "Beginner",
    stage: "8",
    github: "https://github.com/browser-use/browser-use",
  },
];

const difficultyColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-blue-100 text-blue-700",
  Advanced: "bg-purple-100 text-purple-700",
};

export default function FrameworksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Framework Comparison</h1>
      <p className="text-gray-600 mb-12">
        Side-by-side comparison of major AI Agent frameworks to help you choose
        the right tool.
      </p>

      {/* Desktop table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="p-3 text-left font-semibold">Framework</th>
              <th className="p-3 text-left font-semibold">Positioning</th>
              <th className="p-3 text-left font-semibold">Best For</th>
              <th className="p-3 text-left font-semibold">Strengths</th>
              <th className="p-3 text-left font-semibold">Weaknesses</th>
              <th className="p-3 text-left font-semibold">Difficulty</th>
              <th className="p-3 text-left font-semibold">Stage</th>
            </tr>
          </thead>
          <tbody>
            {frameworks.map((fw) => (
              <tr key={fw.name} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 font-semibold">
                  <a href={fw.github} className="text-primary-600 hover:underline" target="_blank" rel="noopener noreferrer">
                    {fw.name}
                  </a>
                </td>
                <td className="p-3 text-gray-600">{fw.positioning}</td>
                <td className="p-3 text-gray-600">{fw.bestFor}</td>
                <td className="p-3 text-gray-600">{fw.strengths}</td>
                <td className="p-3 text-gray-600">{fw.weaknesses}</td>
                <td className="p-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[fw.difficulty]}`}>
                    {fw.difficulty}
                  </span>
                </td>
                <td className="p-3 text-gray-500">Stage {fw.stage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="lg:hidden space-y-6">
        {frameworks.map((fw) => (
          <div key={fw.name} className="rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <a href={fw.github} className="text-lg font-semibold text-primary-600 hover:underline" target="_blank" rel="noopener noreferrer">
                {fw.name}
              </a>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[fw.difficulty]}`}>
                {fw.difficulty}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-2">{fw.positioning}</p>
            <p className="text-sm mb-2"><strong>Best for:</strong> {fw.bestFor}</p>
            <p className="text-sm text-green-600">✓ {fw.strengths}</p>
            <p className="text-sm text-red-600">✗ {fw.weaknesses}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
