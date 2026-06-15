import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "框架对比 — AI Agent 从零到一",
  description: "比较 9 个主流 AI Agent 开发框架的优缺点。",
};

const frameworks = [
  { name: "LangChain", description: "最流行的 LLM 应用开发框架，提供链、智能体、记忆和数百个工具集成。", language: "Python", pros: ["丰富的生态", "广泛的集成", "大型社区", "文档完善"], cons: ["学习曲线陡峭", "抽象层较重", "API 频繁变更"] },
  { name: "LangGraph", description: "基于图的多智能体编排框架，支持有状态工作流、循环和持久化。", language: "Python", pros: ["图工作流", "内置持久化", "适合多智能体", "类型安全"], cons: ["简单任务过于复杂", "需要 LangChain 知识", "生态较新"] },
  { name: "LlamaIndex", description: "专注于数据的 LLM 框架，擅长数据摄入、索引和 RAG 检索。", language: "Python", pros: ["最佳 RAG 支持", "数据连接器", "灵活索引", "文档完善"], cons: ["不太关注智能体", "可能很复杂", "以 Python 为主"] },
  { name: "CrewAI", description: "角色扮演 AI 智能体编排框架，智能体有角色、目标和背景故事。", language: "Python", pros: ["直观的角色设计", "易于搭建多智能体", "良好的抽象"], cons: ["自定义流程不够灵活", "生态较新", "工具集成有限"] },
  { name: "AutoGen", description: "微软的多智能体对话框架，智能体通过消息通信。", language: "Python", pros: ["多智能体对话", "微软支持", "灵活组合", "代码执行"], cons: ["配置冗长", "文档有缺口", "对初学者复杂"] },
  { name: "OpenAI Agents SDK", description: "OpenAI 官方 SDK，提供函数调用、代码解释和文件搜索。", language: "Python", pros: ["官方支持", "API 简洁", "内置工具", "维护良好"], cons: ["OpenAI 锁定", "不够灵活", "智能体模式有限"] },
  { name: "Claude Code", description: "Anthropic 的终端 AI 编码智能体，直接在终端操作文件和命令。", language: "TypeScript", pros: ["终端原生", "文件编辑", "多智能体支持", "MCP 集成"], cons: ["仅 CLI 界面", "Anthropic 模型专注", "Token 消耗大"] },
  { name: "Browser-use", description: "Web 浏览智能体框架，可以导航网站、填写表单、点击按钮。", language: "Python", pros: ["Web 自动化", "视觉理解", "设置简单", "积极开发"], cons: ["仅 Web 用例", "可靠性问题", "性能开销"] },
  { name: "OpenHands", description: "开源 AI 软件开发平台，智能体可以写代码、运行命令。", language: "Python", pros: ["完整开发环境", "开源", "Docker 沙箱", "活跃社区"], cons: ["资源消耗大", "设置复杂", "执行较慢"] },
];

const languageColor: Record<string, string> = {
  Python: "bg-blue-100 text-blue-700",
  TypeScript: "bg-yellow-100 text-yellow-700",
};

export default function ZhFrameworksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">框架对比</h1>
      <p className="text-gray-600 mb-12">比较 9 个主流 AI Agent 开发框架的优缺点。</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {frameworks.map((fw) => (
          <div key={fw.name} className="rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold">{fw.name}</h2>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${languageColor[fw.language]}`}>
                {fw.language}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">{fw.description}</p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <h3 className="font-semibold text-green-700 mb-1">✅ 优点</h3>
                <ul className="space-y-1 text-gray-600">
                  {fw.pros.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-red-700 mb-1">⚠️ 缺点</h3>
                <ul className="space-y-1 text-gray-600">
                  {fw.cons.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
