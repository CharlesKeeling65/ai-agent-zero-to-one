import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice Modules",
  description: "Hands-on AI Agent coding exercises from beginner to advanced",
};

const practices = [
  {
    slug: "chatbot",
    title: "Minimal LLM Chatbot",
    stage: 1,
    difficulty: "beginner",
    desc: "Build a simple chatbot using OpenAI/Anthropic API. Learn message structure, prompts, and conversation loops.",
    topics: ["API setup", "Messages", "Conversation loop", "Environment variables"],
  },
  {
    slug: "tool-agent",
    title: "Tool-using Agent",
    stage: 2,
    difficulty: "beginner",
    desc: "Create an agent that can call external tools. Learn function calling, tool definition, and result parsing.",
    topics: ["Tool definition", "Function calling", "Tool selection", "Error handling"],
  },
  {
    slug: "react-agent",
    title: "ReAct Agent",
    stage: 3,
    difficulty: "intermediate",
    desc: "Implement the ReAct pattern with Thought/Action/Observation loops for multi-step reasoning.",
    topics: ["ReAct pattern", "Multi-step reasoning", "Calculator/Search tools", "Trace logging"],
  },
  {
    slug: "rag-agent",
    title: "RAG Agent",
    stage: 5,
    difficulty: "intermediate",
    desc: "Build a Retrieval-Augmented Generation agent that answers questions from your documents.",
    topics: ["Document loading", "Chunking", "Embedding", "Vector search", "Grounded answers"],
  },
  {
    slug: "multi-agent",
    title: "Multi-Agent Workflow",
    stage: 6,
    difficulty: "advanced",
    desc: "Create a team of specialized agents (researcher, writer, reviewer) that collaborate on tasks.",
    topics: ["Agent roles", "Task decomposition", "Communication", "Report generation"],
  },
];

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Practice Modules</h1>
      <p className="text-gray-600 mb-12">
        5 hands-on coding exercises to build real AI Agent skills.
      </p>

      <div className="space-y-6">
        {practices.map((p, i) => (
          <a
            key={p.slug}
            href={`/practice/${p.slug}`}
            className="block rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                  <span className="text-xs text-gray-400">Stage {p.stage}</span>
                </div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.topics.map((t) => (
                <span key={t} className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
