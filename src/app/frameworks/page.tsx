import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Framework Comparison — AI Agent Zero to One",
  description:
    "Compare 9 major AI Agent frameworks side by side: LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, OpenAI Agents SDK, Claude Code, Browser-use, and OpenHands.",
  keywords: [
    "AI agent framework",
    "LangChain vs LlamaIndex",
    "CrewAI vs AutoGen",
    "agent framework comparison",
    "best AI agent framework",
  ],
};

interface Framework {
  name: string;
  positioning: string;
  bestFor: string;
  coreFeatures: string[];
  strengths: string;
  weaknesses: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  stage: string;
  docsUrl: string;
  github: string;
}

const frameworks: Framework[] = [
  {
    name: "LangChain",
    positioning: "General-purpose LLM application framework",
    bestFor: "Building complex LLM applications with chains, agents, and tools",
    coreFeatures: [
      "Chain and LCEL (LangChain Expression Language) for composable pipelines",
      "Agent executor with tool calling support",
      "Wide integration ecosystem (150+ integrations)",
      "Callbacks and tracing for debugging",
    ],
    strengths: "Huge ecosystem, many integrations, extensive documentation, active community",
    weaknesses: "Abstraction overhead, steep learning curve, frequent breaking changes between versions",
    difficulty: "Intermediate",
    stage: "3-5",
    docsUrl: "https://python.langchain.com/docs/",
    github: "https://github.com/langchain-ai/langchain",
  },
  {
    name: "LangGraph",
    positioning: "Stateful agent workflow orchestration",
    bestFor: "Complex multi-step agent workflows with cycles and state management",
    coreFeatures: [
      "Graph-based workflow definition with nodes and edges",
      "Built-in persistence and checkpointing",
      "Human-in-the-loop interrupt and resume",
      "Streaming support for long-running agents",
    ],
    strengths: "Graph-based workflow, persistence, human-in-the-loop, production-ready",
    weaknesses: "Newer ecosystem, smaller community, can be complex for simple use cases",
    difficulty: "Intermediate",
    stage: "5-6",
    docsUrl: "https://langchain-ai.github.io/langgraph/",
    github: "https://github.com/langchain-ai/langgraph",
  },
  {
    name: "LlamaIndex",
    positioning: "Data framework for LLM-powered applications",
    bestFor: "RAG pipelines and knowledge-intensive applications",
    coreFeatures: [
      "Data connectors for 150+ sources (PDFs, APIs, databases)",
      "Advanced indexing and retrieval strategies",
      "Structured data extraction from unstructured text",
      "Query engines with multiple retrieval modes",
    ],
    strengths: "Best-in-class RAG, excellent data connectors, structured extraction, strong documentation",
    weaknesses: "Less general-purpose than LangChain, smaller agent capabilities, opinionated architecture",
    difficulty: "Intermediate",
    stage: "5",
    docsUrl: "https://docs.llamaindex.ai/",
    github: "https://github.com/run-llama/llama_index",
  },
  {
    name: "CrewAI",
    positioning: "Multi-agent orchestration framework",
    bestFor: "Teams of specialized agents collaborating on complex tasks",
    coreFeatures: [
      "Role-based agent definition with goals and backstories",
      "Task delegation and sequential/parallel execution",
      "Built-in memory and delegation between agents",
      "Simple, Pythonic API for quick prototyping",
    ],
    strengths: "Simple API, role-based agents, easy multi-agent setup, good for beginners",
    weaknesses: "Less flexible for complex workflows, limited customization, smaller ecosystem",
    difficulty: "Beginner",
    stage: "6",
    docsUrl: "https://docs.crewai.com/",
    github: "https://github.com/crewAIInc/crewAI",
  },
  {
    name: "AutoGen",
    positioning: "Microsoft multi-agent conversation framework",
    bestFor: "Complex multi-agent conversations with code execution capabilities",
    coreFeatures: [
      "Conversable agents with customizable conversation patterns",
      "Built-in code execution in sandboxed environments",
      "Group chat with configurable speaker selection",
      "Human-in-the-loop conversation steering",
    ],
    strengths: "Microsoft backing, robust code execution, flexible conversation patterns, large community",
    weaknesses: "Complex setup, verbose configuration, steep learning curve for advanced features",
    difficulty: "Advanced",
    stage: "6-7",
    docsUrl: "https://microsoft.github.io/autogen/",
    github: "https://github.com/microsoft/autogen",
  },
  {
    name: "OpenAI Agents SDK",
    positioning: "Official OpenAI agent framework",
    bestFor: "Building agents powered by OpenAI models with native tool use",
    coreFeatures: [
      "Native function calling with automatic tool routing",
      "Multi-agent handoffs and delegation",
      "Guardrails and input/output validation",
      "Built-in tracing and debugging tools",
    ],
    strengths: "Official support, clean API, tight model integration, well-documented",
    weaknesses: "OpenAI models only, less flexible for non-OpenAI providers, smaller ecosystem",
    difficulty: "Beginner",
    stage: "2-3",
    docsUrl: "https://openai.github.io/openai-agents-python/",
    github: "https://github.com/openai/openai-agents-python",
  },
  {
    name: "Claude Code",
    positioning: "Anthropic's terminal-based coding agent",
    bestFor: "Software engineering tasks — code generation, debugging, refactoring via CLI",
    coreFeatures: [
      "Deep codebase understanding with file navigation",
      "MCP (Model Context Protocol) for extensible tool integration",
      "Autonomous multi-file editing and refactoring",
      "Git-aware operations and test execution",
    ],
    strengths: "Deep code understanding, MCP protocol support, autonomous operation, excellent at complex refactors",
    weaknesses: "CLI-only interface, requires Anthropic API key, less suited for non-coding tasks",
    difficulty: "Intermediate",
    stage: "8",
    docsUrl: "https://docs.anthropic.com/en/docs/claude-code",
    github: "https://github.com/anthropics/claude-code",
  },
  {
    name: "Browser-use",
    positioning: "AI-powered browser automation agent",
    bestFor: "Automating web browsing tasks — navigation, form filling, data extraction",
    coreFeatures: [
      "Visual understanding of web page elements",
      "Real browser interaction via Playwright",
      "Multi-step navigation and task completion",
      "Screenshot and DOM-based element detection",
    ],
    strengths: "Simple API, visual web understanding, real browser interaction, easy setup",
    weaknesses: "Niche use case, speed limitations on complex pages, can be fragile with dynamic sites",
    difficulty: "Beginner",
    stage: "8",
    docsUrl: "https://docs.browser-use.com/",
    github: "https://github.com/browser-use/browser-use",
  },
  {
    name: "OpenHands",
    positioning: "Open-source AI software engineering agent",
    bestFor: "End-to-end software development — writing code, running tests, creating PRs",
    coreFeatures: [
      "Full development environment with sandboxed execution",
      "Browser interaction for web-based development tasks",
      "Git integration for commit and PR creation",
      "Multi-model support (OpenAI, Anthropic, local models)",
    ],
    strengths: "Fully open source, full development sandbox, multi-model support, active community",
    weaknesses: "Resource-intensive, complex setup, still maturing, occasional reliability issues",
    difficulty: "Advanced",
    stage: "8",
    docsUrl: "https://docs.all-hands.dev/",
    github: "https://github.com/All-Hands-AI/OpenHands",
  },
];

const difficultyColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-blue-100 text-blue-700",
  Advanced: "bg-purple-100 text-purple-700",
};

export default function FrameworksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Framework Comparison</h1>
      <p className="text-gray-600 mb-4">
        A comprehensive comparison of 9 major AI Agent frameworks to help you
        choose the right tool for your project and skill level.
      </p>
      <p className="text-sm text-gray-400 mb-12">
        Difficulty levels correspond to the learning roadmap stages. Beginners
        should start with Stage 2-3 frameworks; advanced frameworks assume
        Stage 6-8 knowledge.
      </p>

      {/* Desktop table */}
      <div className="hidden xl:block overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="p-3 text-left font-semibold whitespace-nowrap">
                Framework
              </th>
              <th className="p-3 text-left font-semibold">Positioning</th>
              <th className="p-3 text-left font-semibold">Best For</th>
              <th className="p-3 text-left font-semibold">Core Features</th>
              <th className="p-3 text-left font-semibold">Strengths</th>
              <th className="p-3 text-left font-semibold">Weaknesses</th>
              <th className="p-3 text-left font-semibold whitespace-nowrap">
                Difficulty
              </th>
              <th className="p-3 text-left font-semibold whitespace-nowrap">
                Stage
              </th>
              <th className="p-3 text-left font-semibold whitespace-nowrap">
                Links
              </th>
            </tr>
          </thead>
          <tbody>
            {frameworks.map((fw) => (
              <tr
                key={fw.name}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="p-3 font-semibold whitespace-nowrap">
                  {fw.name}
                </td>
                <td className="p-3 text-gray-600 text-xs">
                  {fw.positioning}
                </td>
                <td className="p-3 text-gray-600 text-xs">{fw.bestFor}</td>
                <td className="p-3 text-gray-600 text-xs">
                  <ul className="list-disc pl-3 space-y-0.5">
                    {fw.coreFeatures.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 text-green-700 text-xs">{fw.strengths}</td>
                <td className="p-3 text-red-600 text-xs">{fw.weaknesses}</td>
                <td className="p-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[fw.difficulty]}`}
                  >
                    {fw.difficulty}
                  </span>
                </td>
                <td className="p-3 text-gray-500 text-xs whitespace-nowrap">
                  Stage {fw.stage}
                </td>
                <td className="p-3 text-xs whitespace-nowrap">
                  <a
                    href={fw.docsUrl}
                    className="text-primary-600 hover:underline block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Docs
                  </a>
                  <a
                    href={fw.github}
                    className="text-primary-600 hover:underline block"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tablet view — simplified table */}
      <div className="hidden md:block xl:hidden overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="p-3 text-left font-semibold">Framework</th>
              <th className="p-3 text-left font-semibold">Positioning</th>
              <th className="p-3 text-left font-semibold">Best For</th>
              <th className="p-3 text-left font-semibold">Strengths</th>
              <th className="p-3 text-left font-semibold">Weaknesses</th>
              <th className="p-3 text-left font-semibold">Difficulty</th>
              <th className="p-3 text-left font-semibold">Stage</th>
            </tr>
          </thead>
          <tbody>
            {frameworks.map((fw) => (
              <tr
                key={fw.name}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="p-3 font-semibold">
                  <a
                    href={fw.github}
                    className="text-primary-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {fw.name}
                  </a>
                </td>
                <td className="p-3 text-gray-600">{fw.positioning}</td>
                <td className="p-3 text-gray-600">{fw.bestFor}</td>
                <td className="p-3 text-green-700">{fw.strengths}</td>
                <td className="p-3 text-red-600">{fw.weaknesses}</td>
                <td className="p-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[fw.difficulty]}`}
                  >
                    {fw.difficulty}
                  </span>
                </td>
                <td className="p-3 text-gray-500">Stage {fw.stage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-6">
        {frameworks.map((fw) => (
          <div
            key={fw.name}
            className="rounded-xl border border-gray-200 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <a
                href={fw.github}
                className="text-lg font-semibold text-primary-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {fw.name}
              </a>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[fw.difficulty]}`}
              >
                {fw.difficulty}
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-1">
              Stage {fw.stage}
            </p>
            <p className="text-sm text-gray-500 mb-3">{fw.positioning}</p>
            <p className="text-sm mb-2">
              <strong>Best for:</strong> {fw.bestFor}
            </p>

            {/* Core Features */}
            <div className="mb-3">
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">
                Core Features
              </h4>
              <ul className="space-y-1">
                {fw.coreFeatures.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-1.5 text-xs text-gray-600"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gray-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-green-600 mb-1">+ {fw.strengths}</p>
            <p className="text-sm text-red-600 mb-3">- {fw.weaknesses}</p>

            <div className="flex gap-3 text-xs">
              <a
                href={fw.docsUrl}
                className="text-primary-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Docs
              </a>
              <a
                href={fw.github}
                className="text-primary-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Summary section */}
      <div className="mt-16 rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-bold mb-3">How to Choose a Framework</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Just starting out?
            </h3>
            <p className="text-sm text-gray-600">
              Begin with <strong>OpenAI Agents SDK</strong> for the simplest
              agent setup, or <strong>CrewAI</strong> for easy multi-agent
              prototyping.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Building RAG systems?
            </h3>
            <p className="text-sm text-gray-600">
              <strong>LlamaIndex</strong> is purpose-built for data-heavy RAG
              applications. <strong>LangChain</strong> also has strong RAG
              support with more flexibility.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Production agents?
            </h3>
            <p className="text-sm text-gray-600">
              <strong>LangGraph</strong> offers stateful workflows with
              persistence and human-in-the-loop, ideal for production agent
              systems.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Multi-agent systems?
            </h3>
            <p className="text-sm text-gray-600">
              <strong>AutoGen</strong> for complex conversations with code
              execution. <strong>CrewAI</strong> for simpler role-based agent
              teams.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Coding agents?
            </h3>
            <p className="text-sm text-gray-600">
              <strong>Claude Code</strong> for terminal-based development.
              <strong> OpenHands</strong> for full development environment
              automation.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-1">
              Browser automation?
            </h3>
            <p className="text-sm text-gray-600">
              <strong>Browser-use</strong> is the go-to choice for AI-powered
              web browsing tasks with a simple, focused API.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
