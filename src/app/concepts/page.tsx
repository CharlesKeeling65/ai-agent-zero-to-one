import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Core Concepts",
  description: "Essential AI Agent concepts explained for beginners",
};

const concepts = [
  { slug: "what-is-an-agent", title: "What is an AI Agent", stage: 1, difficulty: "beginner" },
  { slug: "agent-vs-chatbot", title: "Agent vs Chatbot", stage: 1, difficulty: "beginner" },
  { slug: "tool-use", title: "Tool Use", stage: 2, difficulty: "beginner" },
  { slug: "function-calling", title: "Function Calling", stage: 2, difficulty: "beginner" },
  { slug: "planning", title: "Planning", stage: 3, difficulty: "intermediate" },
  { slug: "memory", title: "Memory", stage: 4, difficulty: "intermediate" },
  { slug: "reflection", title: "Reflection", stage: 4, difficulty: "intermediate" },
  { slug: "rag", title: "RAG (Retrieval-Augmented Generation)", stage: 5, difficulty: "intermediate" },
  { slug: "agentic-rag", title: "Agentic RAG", stage: 5, difficulty: "intermediate" },
  { slug: "multi-agent", title: "Multi-Agent Systems", stage: 6, difficulty: "advanced" },
  { slug: "mcp", title: "MCP (Model Context Protocol)", stage: 6, difficulty: "advanced" },
  { slug: "context-engineering", title: "Context Engineering", stage: 7, difficulty: "advanced" },
  { slug: "evaluation", title: "Evaluation", stage: 7, difficulty: "advanced" },
  { slug: "human-in-the-loop", title: "Human-in-the-loop", stage: 7, difficulty: "intermediate" },
  { slug: "guardrails", title: "Guardrails", stage: 7, difficulty: "intermediate" },
];

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function ConceptsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Core Concepts</h1>
      <p className="text-gray-600 mb-12">
        15 essential AI Agent concepts explained with examples and mental models.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {concepts.map((concept) => (
          <a
            key={concept.slug}
            href={`/concepts/${concept.slug}`}
            className="rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[concept.difficulty]}`}>
                {concept.difficulty}
              </span>
              <span className="text-xs text-gray-400">Stage {concept.stage}</span>
            </div>
            <h3 className="font-semibold">{concept.title}</h3>
          </a>
        ))}
      </div>
    </div>
  );
}
