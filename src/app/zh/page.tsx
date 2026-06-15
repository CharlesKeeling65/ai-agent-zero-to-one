export default function ZhHomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          AI Agent{" "}
          <span className="text-primary-600">从零到一</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
          一个结构化的学习平台，帮助开发者掌握 AI Agent 开发 —— 从理解基础到构建生产级多智能体系统。
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="/zh/roadmap"
            className="rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
          >
            开始学习 →
          </a>
          <a
            href="/zh/concepts"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            浏览概念
          </a>
        </div>
      </section>

      {/* Learning Path */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-center mb-12">📚 学习路线图</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              stage: "阶段 0-2",
              title: "基础入门",
              desc: "前置知识、LLM 基础、工具使用与函数调用",
              color: "bg-green-50 border-green-200",
            },
            {
              stage: "阶段 3-5",
              title: "核心技能",
              desc: "ReAct 模式、记忆、反思与 RAG 智能体",
              color: "bg-blue-50 border-blue-200",
            },
            {
              stage: "阶段 6-8",
              title: "进阶提升",
              desc: "多智能体系统、工程化与实际应用",
              color: "bg-purple-50 border-purple-200",
            },
          ].map((item) => (
            <div key={item.stage} className={`rounded-xl border-2 p-6 ${item.color}`}>
              <span className="text-xs font-semibold text-gray-500 uppercase">{item.stage}</span>
              <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-center mb-12">🚀 快速开始</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/zh/concepts", icon: "📖", title: "核心概念", desc: "15+ 概念页面" },
            { href: "/zh/frameworks", icon: "⚡", title: "框架对比", desc: "比较主流工具" },
            { href: "/zh/practice", icon: "💻", title: "实战练习", desc: "5 个动手模块" },
            { href: "/zh/resources", icon: "📚", title: "资源库", desc: "精选学习资源" },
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

      {/* Frameworks */}
      <section className="mt-20 text-center">
        <h2 className="text-2xl font-bold mb-8">🛠️ 涵盖框架</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {["LangChain", "LangGraph", "LlamaIndex", "CrewAI", "AutoGen", "OpenAI Agents SDK", "Claude Code", "Browser-use", "OpenHands", "MCP"].map((name) => (
            <span key={name} className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
              {name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
