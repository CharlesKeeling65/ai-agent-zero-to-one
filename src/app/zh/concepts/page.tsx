import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "核心概念 — AI Agent 从零到一",
  description: "15 个 AI Agent 核心概念，配有示例和思维模型。",
};

const concepts = [
  // 阶段 1: 基础
  { slug: "what-is-an-agent", title: "什么是 AI Agent", summary: "AI Agent 是一种能够感知环境、做出决策并采取行动以实现目标的自主系统。", stage: 1, difficulty: "入门" },
  { slug: "agent-vs-chatbot", title: "Agent 与 Chatbot 的区别", summary: "Chatbot 只是回复消息，而 Agent 能够推理、规划、使用工具并自主行动。", stage: 1, difficulty: "入门" },
  // 阶段 2: 工具
  { slug: "tool-use", title: "工具使用", summary: "工具使用让 Agent 能够与外部系统交互 —— API、数据库、文件系统等。", stage: 2, difficulty: "入门" },
  { slug: "function-calling", title: "函数调用", summary: "函数调用是 LLM 输出结构化函数调用的机制，是可靠工具使用的基础。", stage: 2, difficulty: "入门" },
  { slug: "structured-output", title: "结构化输出", summary: "结构化输出让 LLM 生成 JSON 等特定格式的响应，而非自由文本。", stage: 2, difficulty: "入门" },
  // 阶段 3: 推理
  { slug: "planning", title: "规划", summary: "规划是将复杂任务分解为有序子任务的能力。", stage: 3, difficulty: "中级" },
  // 阶段 4: 学习
  { slug: "memory", title: "记忆", summary: "记忆系统让 Agent 能够在交互间保留信息。", stage: 4, difficulty: "中级" },
  { slug: "reflection", title: "反思", summary: "反思是 Agent 评估自身输出和决策的能力，实现自我纠正。", stage: 4, difficulty: "中级" },
  // 阶段 5: 知识
  { slug: "rag", title: "RAG（检索增强生成）", summary: "RAG 通过在生成答案前从知识库检索相关文档来增强 LLM 响应。", stage: 5, difficulty: "中级" },
  { slug: "agentic-rag", title: "Agentic RAG", summary: "Agentic RAG 让 Agent 主动决定检索什么、如何查询、何时搜索。", stage: 5, difficulty: "中级" },
  // 阶段 6: 协作
  { slug: "multi-agent", title: "多智能体系统", summary: "多智能体系统使用多个专业 Agent 协同工作，每个处理子任务。", stage: 6, difficulty: "高级" },
  { slug: "mcp", title: "MCP（模型上下文协议）", summary: "MCP 是连接 AI 模型与外部工具和数据源的标准化协议。", stage: 6, difficulty: "高级" },
  // 阶段 7: 工程化
  { slug: "context-engineering", title: "上下文工程", summary: "上下文工程是设计 LLM 所见信息的实践 —— 系统提示、检索文档、对话历史。", stage: 7, difficulty: "高级" },
  { slug: "evaluation", title: "评估", summary: "评估衡量 Agent 在准确性、延迟、成本和安全性方面的表现。", stage: 7, difficulty: "高级" },
  { slug: "human-in-the-loop", title: "人机协作", summary: "HITL 设计让人类在关键决策中保持参与，平衡自主性与安全性。", stage: 7, difficulty: "中级" },
  { slug: "guardrails", title: "护栏", summary: "护栏是限制 Agent 行为的安全约束 —— 输入验证、输出过滤、行动限制。", stage: 7, difficulty: "中级" },
  { slug: "agentic-workflow", title: "智能体工作流", summary: "将 AI Agent 集成到业务流程中作为自主决策步骤的工作流模式。", stage: 7, difficulty: "高级" },
  { slug: "prompt-caching", title: "提示缓存", summary: "缓存重复的提示前缀以减少延迟和成本的技术。", stage: 7, difficulty: "中级" },
  // 阶段 8: 前沿 (2025-2026)
  { slug: "a2a", title: "A2A（智能体间协议）", summary: "Google 2025 年推出的开放协议，让不同 AI Agent 能够跨框架发现、通信和协作。", stage: 8, difficulty: "高级" },
  { slug: "computer-use", title: "计算机使用", summary: "AI Agent 通过 GUI 与计算机交互的能力 —— 点击、打字、读屏、导航应用。", stage: 8, difficulty: "高级" },
  { slug: "vibe-coding", title: "氛围编程", summary: "Andrej Karpathy 2025 年提出的编程方式：用自然语言描述意图，AI 生成代码。", stage: 8, difficulty: "中级" },
  { slug: "agent-ops", title: "Agent Ops（智能体运维）", summary: "部署、监控和维护生产环境中 AI Agent 的实践、工具和基础设施。", stage: 8, difficulty: "高级" },
];

const difficultyColor: Record<string, string> = {
  "入门": "bg-green-100 text-green-700",
  "中级": "bg-blue-100 text-blue-700",
  "高级": "bg-purple-100 text-purple-700",
};

export default function ZhConceptsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">核心概念</h1>
      <p className="text-gray-600 mb-12">15 个 AI Agent 核心概念，配有示例和思维模型。</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {concepts.map((concept) => (
          <a
            key={concept.slug}
            href={`/zh/concepts/${concept.slug}`}
            className="rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[concept.difficulty]}`}>
                {concept.difficulty}
              </span>
              <span className="text-xs text-gray-400">阶段 {concept.stage}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{concept.title}</h3>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{concept.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
