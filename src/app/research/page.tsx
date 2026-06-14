import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research Notes",
  description: "Research methodology, source maps, and summary statistics for AI Agent learning",
};

const researchFiles = [
  {
    name: "source-map.md",
    path: "docs/research/source-map.md",
    desc: "Master index of all research sources — official docs, papers, courses, and GitHub projects used to build this platform.",
    stats: "9 official docs, 5 papers, 4 courses, 6 GitHub projects",
  },
  {
    name: "framework-comparison.md",
    path: "docs/research/framework-comparison.md",
    desc: "Detailed comparison of major AI Agent frameworks: LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, and more.",
    stats: "9 frameworks compared across 7 dimensions",
  },
  {
    name: "tutorial-resources.md",
    path: "docs/research/tutorial-resources.md",
    desc: "Curated tutorials organized by difficulty: beginner (Stage 1-2), intermediate (Stage 3-5), and advanced (Stage 6-8).",
    stats: "11 tutorials from OpenAI, Anthropic, LangChain, LlamaIndex, CrewAI, MCP",
  },
  {
    name: "video-resources.md",
    path: "docs/research/video-resources.md",
    desc: "Video courses and talks including DeepLearning.AI short courses, YouTube channels, and conference presentations.",
    stats: "4 courses, 4 YouTube channels, 2 conference talks",
  },
  {
    name: "papers-and-surveys.md",
    path: "docs/research/papers-and-surveys.md",
    desc: "Key academic papers: foundational (ReAct, CoT, Toolformer), architecture (Reflexion, Voyager), and comprehensive surveys.",
    stats: "9 papers covering 2020-2024",
  },
  {
    name: "github-projects.md",
    path: "docs/research/github-projects.md",
    desc: "Notable open-source projects: frameworks, autonomous agents, specialized agents, and MCP ecosystem tools.",
    stats: "15 projects, 6 with 40k+ GitHub stars",
  },
];

const summaryStats = [
  { label: "Total Sources", value: "50+", desc: "Across all categories" },
  { label: "Frameworks Covered", value: "9", desc: "LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, OpenAI SDK, Claude Code, Browser-use, OpenHands" },
  { label: "Academic Papers", value: "9", desc: "From 2020 to 2024" },
  { label: "Video Courses", value: "4+", desc: "DeepLearning.AI and YouTube" },
  { label: "GitHub Projects", value: "15", desc: "Total stars: 600k+" },
  { label: "Learning Stages", value: "9", desc: "From ML foundations to production agents" },
];

const methodologySteps = [
  {
    step: 1,
    title: "Source Prioritization",
    desc: "Official documentation and GitHub repositories were prioritized first, followed by courses, papers, and community blogs. This ensures accuracy and reduces reliance on potentially outdated third-party content.",
  },
  {
    step: 2,
    title: "Cross-Referencing",
    desc: "Every claim was cross-referenced across at least two sources. Framework features were verified against official docs and tested in code where possible.",
  },
  {
    step: 3,
    title: "Difficulty & Stage Rating",
    desc: "Each resource was rated for difficulty (beginner/intermediate/advanced) based on prerequisite knowledge required, and mapped to one of the 9 learning stages in the roadmap.",
  },
  {
    step: 4,
    title: "Video & Multi-Modal Sources",
    desc: "Video resources from YouTube, Bilibili, and DeepLearning.AI were included for learners who prefer visual content. Conference talks were prioritized for their expert insights.",
  },
  {
    step: 5,
    title: "Verification & Freshness",
    desc: "When web search was unavailable, entries were marked as 'Needs verification'. All sources were checked for recency — the AI agent field evolves rapidly, so 2024+ content was preferred.",
  },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Research Notes</h1>
      <p className="text-gray-600 mb-12">
        Research methodology, source maps, and summary statistics used to build this learning platform.
      </p>

      {/* Summary Stats */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6">Summary Statistics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 p-5 text-center"
            >
              <div className="text-3xl font-bold text-primary-600">{stat.value}</div>
              <div className="text-sm font-semibold text-gray-800 mt-1">{stat.label}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Research Methodology */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6">Research Methodology</h2>
        <div className="space-y-4">
          {methodologySteps.map((m) => (
            <div
              key={m.step}
              className="rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">
                  {m.step}
                </span>
                <h3 className="text-sm font-semibold text-gray-800">{m.title}</h3>
              </div>
              <p className="text-sm text-gray-600 pl-10">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Research Files */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6">Research Files</h2>
        <div className="space-y-4">
          {researchFiles.map((file) => (
            <div
              key={file.name}
              className="rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-400">📄</span>
                    <code className="text-sm font-semibold text-primary-600">
                      {file.path}
                    </code>
                  </div>
                  <p className="text-sm text-gray-600">{file.desc}</p>
                </div>
                <span className="shrink-0 ml-4 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                  {file.stats}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Covered Topics */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6">Covered Topics</h2>
        <div className="flex flex-wrap gap-2">
          {[
            "LangChain", "LangGraph", "LlamaIndex", "CrewAI", "AutoGen",
            "OpenAI Agents SDK", "Claude Code", "MCP", "Browser-use",
            "OpenHands", "AutoGPT", "Agentic RAG", "Multi-Agent Systems",
            "ReAct", "Tool Use", "Function Calling", "Memory", "Planning",
            "Reflection", "Evaluation", "Context Engineering",
            "SWE-agent", "MetaGPT", "Aider", "Voyager",
          ].map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 hover:bg-primary-50 hover:text-primary-700 transition-colors"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      {/* Framework Comparison Summary */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-6">Framework Comparison at a Glance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 pr-4 text-left font-semibold text-gray-700">Framework</th>
                <th className="py-2 pr-4 text-left font-semibold text-gray-700">Best For</th>
                <th className="py-2 pr-4 text-left font-semibold text-gray-700">Difficulty</th>
                <th className="py-2 text-left font-semibold text-gray-700">Stage</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "LangChain", best: "Complex LLM apps", diff: "Intermediate", stage: "3-5" },
                { name: "LangGraph", best: "Stateful agent workflows", diff: "Intermediate", stage: "5-6" },
                { name: "LlamaIndex", best: "RAG applications", diff: "Intermediate", stage: "5" },
                { name: "CrewAI", best: "Multi-agent teams", diff: "Beginner", stage: "6" },
                { name: "AutoGen", best: "Complex agent interactions", diff: "Advanced", stage: "6-7" },
                { name: "OpenAI Agents SDK", best: "OpenAI model users", diff: "Beginner", stage: "2-3" },
                { name: "Claude Code", best: "Software engineering", diff: "Intermediate", stage: "8" },
                { name: "Browser-use", best: "Browser tasks", diff: "Beginner", stage: "8" },
                { name: "OpenHands", best: "Full-stack development", diff: "Advanced", stage: "8" },
              ].map((fw) => (
                <tr key={fw.name} className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium text-gray-800">{fw.name}</td>
                  <td className="py-2 pr-4 text-gray-600">{fw.best}</td>
                  <td className="py-2 pr-4">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        fw.diff === "Beginner"
                          ? "bg-green-100 text-green-700"
                          : fw.diff === "Intermediate"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {fw.diff}
                    </span>
                  </td>
                  <td className="py-2 text-gray-500">{fw.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Research Notes */}
      <section>
        <h2 className="text-xl font-bold mb-6">Research Notes</h2>
        <div className="rounded-xl border border-gray-200 p-5">
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>Sources were prioritized: official docs &gt; GitHub repos &gt; courses &gt; papers &gt; blogs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>Difficulty ratings based on prerequisite knowledge required, not content complexity</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>Stage mapping aligns with the 9-stage learning roadmap in the curriculum</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>When web search was unavailable, entries were marked for verification</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>Star counts on GitHub are approximate and change rapidly</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-0.5">*</span>
              <span>arXiv papers may not be peer-reviewed; survey papers provide good entry points for deeper research</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
