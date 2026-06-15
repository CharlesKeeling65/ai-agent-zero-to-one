import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "实战练习 — AI Agent 从零到一",
  description: "5 个从零开始的动手练习模块。",
};

const practices = [
  { slug: "minimal-chatbot", title: "最小化聊天机器人", summary: "使用 OpenAI API 构建简单的聊天机器人。学习提示词工程、消息格式和对话流的基础。", stage: 1, difficulty: "入门" },
  { slug: "tool-using-agent", title: "工具使用智能体", summary: "创建能够调用外部工具的智能体 —— 网络搜索、计算器、文件系统。学习函数调用和工具编排。", stage: 2, difficulty: "入门" },
  { slug: "react-agent", title: "ReAct 智能体", summary: "实现 ReAct（推理 + 行动）模式。构建能够推理、采取行动并迭代观察结果的智能体。", stage: 3, difficulty: "中级" },
  { slug: "rag-agent", title: "RAG 智能体", summary: "构建检索增强生成智能体，搜索知识库并生成带引用的有据可查的答案。", stage: 5, difficulty: "中级" },
  { slug: "multi-agent-workflow", title: "多智能体工作流", summary: "创建多智能体系统，专业智能体协作完成复杂任务 —— 研究员、写作者和审阅者协同工作。", stage: 6, difficulty: "高级" },
];

const difficultyColor: Record<string, string> = {
  "入门": "bg-green-100 text-green-700",
  "中级": "bg-blue-100 text-blue-700",
  "高级": "bg-purple-100 text-purple-700",
};

export default function ZhPracticePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">实战练习</h1>
      <p className="text-gray-600 mb-12">5 个从零开始的动手练习模块，从聊天机器人到多智能体工作流。</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {practices.map((p) => (
          <a
            key={p.slug}
            href={`/practice/${p.slug}`}
            className="rounded-xl border border-gray-200 p-6 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[p.difficulty]}`}>
                {p.difficulty}
              </span>
              <span className="text-xs text-gray-400">阶段 {p.stage}</span>
            </div>
            <h2 className="text-lg font-bold mb-2">{p.title}</h2>
            <p className="text-sm text-gray-600">{p.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
