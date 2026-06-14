import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research Notes",
  description: "Research methodology and source maps for AI Agent learning",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Research Notes</h1>
      <p className="text-gray-600 mb-8">
        Research methodology, source maps, and notes used to build this learning platform.
      </p>

      <div className="space-y-8">
        <section className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">📋 Research Methodology</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>1. Prioritize official documentation and GitHub repositories</li>
            <li>2. Cross-reference multiple sources for accuracy</li>
            <li>3. Include video resources from YouTube, Bilibili, and DeepLearning.AI</li>
            <li>4. Rate difficulty and recommended learning stage for each resource</li>
            <li>5. Note verification needs when web access is unavailable</li>
          </ul>
        </section>

        <section className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">📁 Research Files</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/source-map.md</code>
              <span className="text-gray-500">— Master source index</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/framework-comparison.md</code>
              <span className="text-gray-500">— Detailed framework comparison</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/tutorial-resources.md</code>
              <span className="text-gray-500">— Curated tutorials</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/video-resources.md</code>
              <span className="text-gray-500">— Video courses and talks</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/papers-and-surveys.md</code>
              <span className="text-gray-500">— Academic papers</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-400">📄</span>
              <code className="text-primary-600">docs/research/github-projects.md</code>
              <span className="text-gray-500">— Open source projects</span>
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">🔍 Covered Topics</h2>
          <div className="flex flex-wrap gap-2">
            {[
              "LangChain", "LangGraph", "LlamaIndex", "CrewAI", "AutoGen",
              "OpenAI Agents SDK", "Claude Code", "MCP", "Browser-use",
              "OpenHands", "AutoGPT", "Agentic RAG", "Multi-Agent Systems",
              "ReAct", "Tool Use", "Function Calling", "Memory", "Planning",
              "Reflection", "Evaluation", "Context Engineering",
            ].map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
              >
                {topic}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
