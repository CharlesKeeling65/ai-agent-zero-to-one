import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Roadmap — AI Agent Zero to One",
  description:
    "A detailed 9-stage learning roadmap from zero knowledge to building production AI Agent applications, with topics, resources, and time estimates.",
  keywords: [
    "AI agent roadmap",
    "LLM learning path",
    "agent development guide",
    "AI agent tutorial",
  ],
};

interface Stage {
  id: number;
  title: string;
  color: string;
  description: string;
  topics: string[];
  resources: { name: string; url: string }[];
  estimatedTime: string;
  prerequisites: string;
}

const stages: Stage[] = [
  {
    id: 0,
    title: "Prerequisites",
    color: "border-gray-400",
    description:
      "Build the foundational programming skills needed for everything that follows. You should be comfortable writing scripts, calling HTTP APIs, and navigating a terminal before moving on.",
    topics: [
      "Python fundamentals — variables, functions, classes, error handling",
      "HTTP & REST API basics — requests, JSON payloads, status codes",
      "Command-line proficiency — running scripts, managing virtual environments",
      "Optional: JavaScript / TypeScript basics for front-end agent UIs",
      "Package management — pip, venv, npm basics",
    ],
    resources: [
      {
        name: "Python Official Tutorial",
        url: "https://docs.python.org/3/tutorial/",
      },
      {
        name: "freeCodeCamp — APIs for Beginners",
        url: "https://www.youtube.com/watch?v=GZvSYJDk-us",
      },
    ],
    estimatedTime: "1-2 weeks",
    prerequisites:
      "No prior AI knowledge required. Basic programming experience in any language is helpful but not mandatory.",
  },
  {
    id: 1,
    title: "LLM & Agent Basics",
    color: "border-green-400",
    description:
      "Understand how Large Language Models work at a conceptual level and what distinguishes an AI Agent from a simple chatbot. This stage focuses on mental models rather than code.",
    topics: [
      "LLM concepts — tokens, context window, temperature, top-p sampling",
      "Prompt engineering fundamentals — system prompts, few-shot examples",
      "What is an AI Agent — autonomy, goal-directed behavior, tool use",
      "Agent vs Chatbot — statefulness, planning, and action capabilities",
      "Major model providers — OpenAI, Anthropic, Google, open-source models",
    ],
    resources: [
      {
        name: "Anthropic — Introduction to AI",
        url: "https://docs.anthropic.com/en/docs/about-claude/models",
      },
      {
        name: "OpenAI API Docs — Chat Completions",
        url: "https://platform.openai.com/docs/guides/text-generation",
      },
    ],
    estimatedTime: "1 week",
    prerequisites:
      "Stage 0 completed. You should be able to make an API call and parse a JSON response.",
  },
  {
    id: 2,
    title: "Tool Use & Function Calling",
    color: "border-green-400",
    description:
      "Learn how to give LLMs the ability to interact with the outside world by defining tools and handling function calls. This is the mechanism that turns a language model into an agent.",
    topics: [
      "Defining tool schemas — JSON Schema for function parameters",
      "Function calling mechanism — how models decide to call tools",
      "Tool selection and routing — matching user intent to the right tool",
      "Error handling and retry strategies for tool failures",
      "Parallel and sequential tool execution patterns",
    ],
    resources: [
      {
        name: "OpenAI — Function Calling Guide",
        url: "https://platform.openai.com/docs/guides/function-calling",
      },
      {
        name: "Anthropic — Tool Use Docs",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use",
      },
    ],
    estimatedTime: "1-2 weeks",
    prerequisites:
      "Stage 1 completed. Comfortable with API calls and understand how LLMs generate text.",
  },
  {
    id: 3,
    title: "ReAct & Planning",
    color: "border-blue-400",
    description:
      "Master the ReAct (Reasoning + Acting) pattern and chain-of-thought techniques that let agents break complex tasks into manageable steps. This is where agents start to think before they act.",
    topics: [
      "ReAct pattern — Thought / Action / Observation loop",
      "Chain-of-Thought (CoT) reasoning — step-by-step problem decomposition",
      "Planning strategies — forward planning, goal decomposition, replanning",
      "Self-reflection and self-correction during execution",
      "Handling failure and recovery in multi-step tasks",
    ],
    resources: [
      {
        name: "ReAct Paper (Yao et al., 2022)",
        url: "https://arxiv.org/abs/2210.03629",
      },
      {
        name: "LangChain — Agents Guide",
        url: "https://python.langchain.com/docs/concepts/agents/",
      },
    ],
    estimatedTime: "2 weeks",
    prerequisites:
      "Stage 2 completed. You should understand tool calling and have built a basic tool-using agent.",
  },
  {
    id: 4,
    title: "Memory & Reflection",
    color: "border-blue-400",
    description:
      "Give your agents the ability to remember, learn from past interactions, and reflect on their own performance. Memory systems are what separate one-shot tools from persistent assistants.",
    topics: [
      "Short-term memory — conversation history, sliding window, summarization",
      "Long-term memory — vector stores, episodic memory, semantic memory",
      "Reflection patterns — self-critique, hindsight experience replay",
      "Self-correction mechanisms — detecting and recovering from mistakes",
      "Memory management — pruning, relevance scoring, storage backends",
    ],
    resources: [
      {
        name: "LangChain Memory Modules",
        url: "https://python.langchain.com/docs/concepts/memory/",
      },
      {
        name: "Reflexion Paper (Shinn et al., 2023)",
        url: "https://arxiv.org/abs/2303.11366",
      },
    ],
    estimatedTime: "2 weeks",
    prerequisites:
      "Stage 3 completed. Familiar with ReAct pattern and have built agents that can reason and act.",
  },
  {
    id: 5,
    title: "RAG Agent",
    color: "border-blue-400",
    description:
      "Build agents that can retrieve and reason over external knowledge. RAG (Retrieval-Augmented Generation) combines document processing, embeddings, and vector search to ground agent responses in real data.",
    topics: [
      "Document loading and parsing — PDFs, web pages, databases, APIs",
      "Text chunking strategies — fixed-size, semantic, recursive splitting",
      "Embeddings — what they are, how to generate them, choosing models",
      "Vector search and retrieval — similarity search, hybrid search, reranking",
      "Agentic RAG — multi-step retrieval, query rewriting, self-querying",
    ],
    resources: [
      {
        name: "LlamaIndex — RAG Guide",
        url: "https://docs.llamaindex.ai/en/stable/understanding/rag/",
      },
      {
        name: "Pinecone — What is RAG?",
        url: "https://www.pinecone.io/learn/retrieval-augmented-generation/",
      },
    ],
    estimatedTime: "2-3 weeks",
    prerequisites:
      "Stage 4 completed. Understand memory systems and have experience with vector stores.",
  },
  {
    id: 6,
    title: "Multi-Agent Workflow",
    color: "border-purple-400",
    description:
      "Move beyond single agents to systems where multiple specialized agents collaborate to solve complex problems. Learn different architectures and coordination patterns for building agent teams.",
    topics: [
      "Multi-agent architectures — hierarchical, peer-to-peer, swarm",
      "Role-based agents — assigning specialized capabilities and personas",
      "Coordination patterns — delegation, voting, blackboard, message passing",
      "Task decomposition — breaking complex tasks across agent boundaries",
      "Conflict resolution and consensus mechanisms",
    ],
    resources: [
      {
        name: "CrewAI Documentation",
        url: "https://docs.crewai.com/",
      },
      {
        name: "AutoGen by Microsoft",
        url: "https://microsoft.github.io/autogen/",
      },
    ],
    estimatedTime: "2-3 weeks",
    prerequisites:
      "Stage 5 completed. Have built single-agent RAG systems and understand agent reasoning patterns.",
  },
  {
    id: 7,
    title: "Engineering & Deployment",
    color: "border-purple-400",
    description:
      "Learn the engineering practices needed to take agents from prototype to production. This stage covers evaluation, safety, observability, and the infrastructure required for reliable agent systems.",
    topics: [
      "Evaluation frameworks — benchmarking, automated testing, human evaluation",
      "Guardrails and safety — input validation, output filtering, content policy",
      "Human-in-the-loop patterns — approval gates, escalation, feedback loops",
      "Observability — logging, tracing, cost tracking, latency monitoring",
      "Production deployment — containerization, scaling, rate limiting, fallbacks",
    ],
    resources: [
      {
        name: "LangSmith — Agent Evaluation",
        url: "https://docs.smith.langchain.com/concepts/evaluation",
      },
      {
        name: "Anthropic — Responsible Scaling Policy",
        url: "https://www.anthropic.com/news/anthropics-responsible-scaling-policy",
      },
    ],
    estimatedTime: "2-3 weeks",
    prerequisites:
      "Stage 6 completed. Have built multi-agent systems and understand common failure modes.",
  },
  {
    id: 8,
    title: "Real Applications",
    color: "border-orange-400",
    description:
      "Apply everything you have learned by building real-world agent applications. This stage is about shipping — coding assistants, research tools, browser automation, and enterprise workflows that deliver actual value.",
    topics: [
      "Coding agents — code generation, debugging, refactoring, test writing",
      "Research agents — web search, paper summarization, data analysis",
      "Browser agents — web automation, form filling, scraping, UI testing",
      "Enterprise workflows — customer support, document processing, reporting",
      "Portfolio projects — building and showcasing complete agent applications",
    ],
    resources: [
      {
        name: "OpenHands — Open Source Coding Agent",
        url: "https://github.com/All-Hands-AI/OpenHands",
      },
      {
        name: "Browser-use — Web Agent",
        url: "https://github.com/browser-use/browser-use",
      },
    ],
    estimatedTime: "3-4 weeks",
    prerequisites:
      "Stage 7 completed. Have experience deploying and evaluating agent systems. Ready to build production applications.",
  },
];

const stageColorBg: Record<string, string> = {
  "border-gray-400": "bg-gray-100",
  "border-green-400": "bg-green-50",
  "border-blue-400": "bg-blue-50",
  "border-purple-400": "bg-purple-50",
  "border-orange-400": "bg-orange-50",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Learning Roadmap</h1>
      <p className="text-gray-600 mb-4">
        A detailed 9-stage journey from zero knowledge to building real AI Agent
        applications. Each stage builds on the previous one — follow them in
        order for the best learning experience.
      </p>
      <p className="text-sm text-gray-400 mb-12">
        Total estimated time: 15-20 weeks (part-time study)
      </p>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-10">
          {stages.map((stage) => (
            <div key={stage.id} className="relative flex gap-6">
              {/* Circle marker */}
              <div
                className={`relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 ${stage.color} bg-white text-lg font-bold`}
              >
                {stage.id}
              </div>

              {/* Card */}
              <div
                className={`flex-1 rounded-xl border ${stage.color} p-6 hover:shadow-md transition-shadow`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-gray-400 uppercase">
                    Stage {stage.id}
                  </span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                    {stage.estimatedTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{stage.title}</h3>

                {/* Description */}
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {stage.description}
                </p>

                {/* Prerequisites */}
                <div className="mt-4 rounded-lg bg-gray-50 px-4 py-3">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">
                    Prerequisites
                  </h4>
                  <p className="text-sm text-gray-600">{stage.prerequisites}</p>
                </div>

                {/* Key Topics */}
                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">
                    Key Topics
                  </h4>
                  <ul className="space-y-1.5">
                    {stage.topics.map((topic, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources */}
                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">
                    Recommended Resources
                  </h4>
                  <ul className="space-y-1">
                    {stage.resources.map((resource, i) => (
                      <li key={i} className="text-sm">
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:underline"
                        >
                          {resource.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary footer */}
      <div className="mt-16 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-bold mb-2">What Comes Next?</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          After completing all 9 stages, you will have the skills to design,
          build, evaluate, and deploy AI Agent systems. Continue learning by
          contributing to open-source agent projects, building your portfolio,
          and staying current with the rapidly evolving agent ecosystem. The best
          way to learn is to build — pick a real problem and solve it with an
          agent.
        </p>
      </div>
    </div>
  );
}
