export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          AI Agent{" "}
          <span className="text-primary-600">Zero to One</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
          A structured learning platform for developers who want to master AI
          Agent development — from understanding the basics to building
          production-ready multi-agent systems.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="/roadmap"
            className="rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
          >
            Start Learning →
          </a>
          <a
            href="/concepts"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Browse Concepts
          </a>
        </div>
      </section>

      {/* Learning Path */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-center mb-12">
          📚 Learning Roadmap
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              stage: "Stage 0-2",
              title: "Foundations",
              desc: "Prerequisites, LLM basics, tool use and function calling",
              color: "bg-green-50 border-green-200",
            },
            {
              stage: "Stage 3-5",
              title: "Core Skills",
              desc: "ReAct pattern, memory, reflection, and RAG agents",
              color: "bg-blue-50 border-blue-200",
            },
            {
              stage: "Stage 6-8",
              title: "Advanced",
              desc: "Multi-agent systems, engineering, and real applications",
              color: "bg-purple-50 border-purple-200",
            },
          ].map((item) => (
            <div
              key={item.stage}
              className={`rounded-xl border-2 p-6 ${item.color}`}
            >
              <span className="text-xs font-semibold text-gray-500 uppercase">
                {item.stage}
              </span>
              <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-center mb-12">
          🚀 Quick Start
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/concepts",
              icon: "📖",
              title: "Core Concepts",
              desc: "15+ concept pages",
            },
            {
              href: "/frameworks",
              icon: "⚡",
              title: "Frameworks",
              desc: "Compare top tools",
            },
            {
              href: "/practice",
              icon: "💻",
              title: "Practice",
              desc: "5 hands-on modules",
            },
            {
              href: "/resources",
              icon: "📚",
              title: "Resources",
              desc: "Curated library",
            },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-md transition-all"
            >
              <span className="text-2xl">{item.icon}</span>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="mt-20 text-center">
        <h2 className="text-2xl font-bold mb-8">🛠️ Covered Frameworks</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            "LangChain",
            "LangGraph",
            "LlamaIndex",
            "CrewAI",
            "AutoGen",
            "OpenAI Agents SDK",
            "Claude Code",
            "Browser-use",
            "OpenHands",
            "MCP",
          ].map((name) => (
            <span
              key={name}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
            >
              {name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
