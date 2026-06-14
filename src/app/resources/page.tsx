import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resource Library",
  description: "Curated tutorials, videos, papers, and projects for AI Agent learning",
};

const resources = [
  { title: "LangChain Documentation", url: "https://python.langchain.com/docs", type: "docs", difficulty: "intermediate", stage: "3-5", desc: "Official LangChain docs with tutorials and API reference" },
  { title: "LlamaIndex Documentation", url: "https://docs.llamaindex.ai", type: "docs", difficulty: "intermediate", stage: "5", desc: "Official docs for building RAG applications" },
  { title: "OpenAI Function Calling Guide", url: "https://platform.openai.com/docs/guides/function-calling", type: "tutorial", difficulty: "beginner", stage: "2", desc: "How to use function calling with OpenAI models" },
  { title: "Anthropic Tool Use Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use", type: "tutorial", difficulty: "beginner", stage: "2", desc: "Claude's tool use capabilities" },
  { title: "ReAct Paper", url: "https://arxiv.org/abs/2210.03629", type: "paper", difficulty: "advanced", stage: "3", desc: "Original ReAct: Synergizing Reasoning and Acting paper" },
  { title: "LangChain for LLM Application Development", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", type: "course", difficulty: "beginner", stage: "3", desc: "DeepLearning.AI short course on LangChain" },
  { title: "CrewAI GitHub", url: "https://github.com/crewAIInc/crewAI", type: "github", difficulty: "beginner", stage: "6", desc: "Multi-agent orchestration framework" },
  { title: "AutoGen GitHub", url: "https://github.com/microsoft/autogen", type: "github", difficulty: "advanced", stage: "6-7", desc: "Microsoft's multi-agent conversation framework" },
  { title: "Browser-use GitHub", url: "https://github.com/browser-use/browser-use", type: "github", difficulty: "beginner", stage: "8", desc: "AI-powered browser automation" },
  { title: "A Survey on LLM-based Agents", url: "https://arxiv.org/abs/2402.01680", type: "paper", difficulty: "advanced", stage: "7", desc: "Comprehensive survey of LLM-based agent systems" },
];

const typeIcon: Record<string, string> = {
  docs: "📄",
  tutorial: "📝",
  paper: "📄",
  course: "🎓",
  github: "🐙",
  video: "🎥",
};

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Resource Library</h1>
      <p className="text-gray-600 mb-12">
        Curated tutorials, documentation, papers, courses, and open-source projects.
      </p>

      <div className="space-y-4">
        {resources.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className="text-xl">{typeIcon[r.type] ?? "📄"}</span>
                <div>
                  <h3 className="font-semibold text-primary-600">{r.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{r.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[r.difficulty]}`}>
                  {r.difficulty}
                </span>
                <span className="text-xs text-gray-400">Stage {r.stage}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
