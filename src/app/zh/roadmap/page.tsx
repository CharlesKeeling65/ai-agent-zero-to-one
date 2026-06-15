import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "学习路线图 — AI Agent 从零到一",
  description: "从零基础到构建生产级 AI Agent 应用的详细 9 阶段学习路线。",
};

interface Stage {
  id: number;
  title: string;
  description: string;
  topics: string[];
  estimatedTime: string;
  prerequisites: string;
  color: string;
}

const stages: Stage[] = [
  { id: 0, title: "前置知识", description: "构建后续所需的基础编程技能。", topics: ["Python 基础", "HTTP 与 REST API", "命令行操作", "可选：JavaScript/TypeScript", "包管理"], estimatedTime: "1-2 周", prerequisites: "无", color: "border-gray-400" },
  { id: 1, title: "LLM 基础", description: "理解大语言模型的工作原理 —— 提示词、温度、Token。", topics: ["LLM 工作原理", "提示词工程基础", "温度与采样", "Token 限制与上下文窗口", "API 使用"], estimatedTime: "1-2 周", prerequisites: "阶段 0", color: "border-green-400" },
  { id: 2, title: "工具与函数调用", description: "学习智能体如何通过结构化函数调用与外部工具交互。", topics: ["函数调用基础", "工具 Schema 设计", "错误处理", "API 集成", "结构化输出"], estimatedTime: "1-2 周", prerequisites: "阶段 1", color: "border-green-400" },
  { id: 3, title: "规划与推理", description: "掌握 ReAct、思维链和任务分解等规划模式。", topics: ["ReAct 模式", "思维链", "任务分解", "计划执行", "思维树"], estimatedTime: "2-3 周", prerequisites: "阶段 2", color: "border-blue-400" },
  { id: 4, title: "记忆与反思", description: "构建能够记忆上下文并从自身输出中学习的智能体。", topics: ["短期记忆", "长期记忆", "向量存储", "反思模式", "自我纠正"], estimatedTime: "2-3 周", prerequisites: "阶段 3", color: "border-blue-400" },
  { id: 5, title: "RAG 与知识", description: "实现检索增强生成，让智能体的回答基于真实数据。", topics: ["RAG 架构", "文档加载与分块", "嵌入模型", "向量数据库", "Agentic RAG"], estimatedTime: "2-3 周", prerequisites: "阶段 4", color: "border-blue-400" },
  { id: 6, title: "多智能体系统", description: "编排多个专业智能体协同完成复杂任务。", topics: ["多智能体架构", "智能体通信", "CrewAI 与 AutoGen", "LangGraph 工作流", "MCP 协议"], estimatedTime: "3-4 周", prerequisites: "阶段 5", color: "border-purple-400" },
  { id: 7, title: "智能体工程", description: "应用生产级工程实践 —— 评估、护栏、上下文工程。", topics: ["评估框架", "护栏与安全", "上下文工程", "可观测性", "成本优化"], estimatedTime: "2-3 周", prerequisites: "阶段 6", color: "border-purple-400" },
  { id: 8, title: "实际应用", description: "构建并部署真实的智能体应用 —— 从原型到生产。", topics: ["应用架构", "部署模式", "用户体验设计", "监控与告警", "反馈迭代"], estimatedTime: "3-4 周", prerequisites: "阶段 7", color: "border-purple-400" },
];

export default function ZhRoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">学习路线图</h1>
      <p className="text-gray-600 mb-12">从零基础到构建生产级 AI Agent 应用的详细 9 阶段学习路线。</p>

      <div className="space-y-8">
        {stages.map((stage) => (
          <div key={stage.id} className={`rounded-xl border-l-4 ${stage.color} bg-white border border-gray-200 p-6`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                阶段 {stage.id}
              </span>
              <h2 className="text-xl font-bold">{stage.title}</h2>
            </div>
            <p className="text-gray-600 mb-4">{stage.description}</p>
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">学习要点</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                {stage.topics.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <span>⏱️ {stage.estimatedTime}</span>
              <span>📋 前置：{stage.prerequisites}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
