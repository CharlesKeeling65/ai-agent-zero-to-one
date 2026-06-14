"use client";

import { useState } from "react";

interface Resource {
  title: string;
  url: string;
  type: string;
  difficulty: string;
  stage: string;
  desc: string;
}

const resources: Resource[] = [
  // Official Documentation
  { title: "OpenAI Platform Docs", url: "https://platform.openai.com/docs", type: "docs", difficulty: "beginner", stage: "1-2", desc: "Comprehensive API documentation for GPT models, function calling, embeddings, and fine-tuning." },
  { title: "Anthropic Claude Docs", url: "https://docs.anthropic.com", type: "docs", difficulty: "beginner", stage: "1-2", desc: "Official documentation for Claude API including tool use, vision, and prompt engineering guides." },
  { title: "LangChain Documentation", url: "https://python.langchain.com/docs", type: "docs", difficulty: "intermediate", stage: "3-5", desc: "Full LangChain docs with tutorials, how-to guides, and API reference for building LLM applications." },
  { title: "LangGraph Documentation", url: "https://langchain-ai.github.io/langgraph", type: "docs", difficulty: "intermediate", stage: "5-6", desc: "Docs for LangGraph, the graph-based agent orchestration framework with state management and persistence." },
  { title: "LlamaIndex Documentation", url: "https://docs.llamaindex.ai", type: "docs", difficulty: "intermediate", stage: "5", desc: "Official docs for building RAG applications with data connectors, indexing, and querying." },
  { title: "CrewAI Documentation", url: "https://docs.crewai.com", type: "docs", difficulty: "beginner", stage: "6", desc: "Multi-agent orchestration framework docs with role-based agents, tasks, and delegation patterns." },
  { title: "MCP Specification", url: "https://modelcontextprotocol.io", type: "docs", difficulty: "advanced", stage: "6", desc: "Model Context Protocol specification for building tool servers and extending agent capabilities." },

  // Courses
  { title: "LangChain for LLM Application Development", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", type: "course", difficulty: "beginner", stage: "3", desc: "DeepLearning.AI short course covering LangChain basics, memory, and document Q&A. Free, 1-2 hours." },
  { title: "AI Agents in LangGraph", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", type: "course", difficulty: "intermediate", stage: "5-6", desc: "Build stateful agent workflows with LangGraph. Covers tool use, planning, and human-in-the-loop. Free, 1-2 hours." },
  { title: "Multi AI Agent Systems with CrewAI", url: "https://www.deeplearning.ai", type: "course", difficulty: "intermediate", stage: "6", desc: "Learn to build multi-agent teams with CrewAI. Covers role assignment, task delegation, and orchestration." },
  { title: "Building AI Agents with Tool Use", url: "https://www.deeplearning.ai", type: "course", difficulty: "beginner", stage: "2", desc: "DeepLearning.AI course on function calling, tool use patterns, and building tool-augmented agents." },
  { title: "Machine Learning Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction", type: "course", difficulty: "beginner", stage: "0", desc: "Andrew Ng's foundational ML course on Coursera. Covers supervised learning, neural networks, and best practices." },

  // Papers
  { title: "ReAct: Synergizing Reasoning and Acting", url: "https://arxiv.org/abs/2210.03629", type: "paper", difficulty: "advanced", stage: "3", desc: "Foundational paper introducing the Thought-Action-Observation loop that underpins modern agent architectures. Yao et al., 2022." },
  { title: "Toolformer: Language Models Can Teach Themselves to Use Tools", url: "https://arxiv.org/abs/2302.04761", type: "paper", difficulty: "advanced", stage: "2", desc: "Paper showing LLMs can autonomously learn when and how to call external tools. Schick et al., 2023." },
  { title: "Reflexion: Language Agents with Verbal Reinforcement Learning", url: "https://arxiv.org/abs/2303.11366", type: "paper", difficulty: "advanced", stage: "4", desc: "Self-reflection mechanism where agents learn from verbal feedback to improve performance. Shinn et al., 2023." },
  { title: "A Survey on LLM-based Autonomous Agents", url: "https://arxiv.org/abs/2402.01680", type: "paper", difficulty: "advanced", stage: "7", desc: "Comprehensive survey covering agent construction, applications, and evaluation methods. Wang et al., 2024." },
  { title: "Chain-of-Thought Prompting", url: "https://arxiv.org/abs/2201.11903", type: "paper", difficulty: "advanced", stage: "1", desc: "Seminal paper on eliciting step-by-step reasoning from LLMs. Wei et al., 2022." },
  { title: "Voyager: An Open-Ended Embodied Agent with LLMs", url: "https://arxiv.org/abs/2305.16291", type: "paper", difficulty: "advanced", stage: "7", desc: "Lifelong learning agent that explores, acquires skills, and discovers new tasks autonomously. Wang et al., 2023." },

  // GitHub Repos
  { title: "AutoGPT", url: "https://github.com/Significant-Gravitas/AutoGPT", type: "github", difficulty: "advanced", stage: "6-7", desc: "Pioneering autonomous GPT agent. 170k+ stars. Demonstrates goal-driven agent loops with self-prompting." },
  { title: "CrewAI", url: "https://github.com/crewAIInc/crewAI", type: "github", difficulty: "beginner", stage: "6", desc: "Multi-agent orchestration framework. 25k+ stars. Simple API for building agent teams with role-based delegation." },
  { title: "Browser-use", url: "https://github.com/browser-use/browser-use", type: "github", difficulty: "beginner", stage: "8", desc: "AI-powered browser automation. 50k+ stars. Agents navigate websites, fill forms, and extract data visually." },
  { title: "OpenHands", url: "https://github.com/All-Hands-AI/OpenHands", type: "github", difficulty: "advanced", stage: "8", desc: "AI software engineer platform. 45k+ stars. Full-stack code generation, debugging, and deployment." },
  { title: "AutoGen", url: "https://github.com/microsoft/autogen", type: "github", difficulty: "advanced", stage: "6-7", desc: "Microsoft's multi-agent conversation framework. 40k+ stars. Supports code execution and group chat." },
  { title: "MetaGPT", url: "https://github.com/geekan/MetaGPT", type: "github", difficulty: "intermediate", stage: "6-7", desc: "Multi-agent meta-framework. 45k+ stars. Simulates a software company with PM, architect, and engineer roles." },
  { title: "SWE-agent", url: "https://github.com/princeton-nlp/SWE-agent", type: "github", difficulty: "intermediate", stage: "8", desc: "GitHub issue solver agent. 15k+ stars. Turns GitHub issues into pull requests automatically." },
  { title: "Aider", url: "https://github.com/paul-gauthier/aider", type: "github", difficulty: "beginner", stage: "8", desc: "AI pair programming in your terminal. 25k+ stars. Edits code in your local git repo with natural language." },

  // Tutorials
  { title: "OpenAI Quickstart", url: "https://platform.openai.com/docs/quickstart", type: "tutorial", difficulty: "beginner", stage: "1", desc: "Your first steps with the OpenAI API. Covers authentication, chat completions, and basic prompt patterns." },
  { title: "Anthropic Getting Started", url: "https://docs.anthropic.com/en/docs/quickstart", type: "tutorial", difficulty: "beginner", stage: "1", desc: "Claude API basics including authentication, message format, and streaming responses." },
  { title: "OpenAI Function Calling Guide", url: "https://platform.openai.com/docs/guides/function-calling", type: "tutorial", difficulty: "beginner", stage: "2", desc: "How to define tools, handle function calls, and build tool-augmented agents with OpenAI." },
  { title: "Claude Tool Use Tutorial", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use", type: "tutorial", difficulty: "beginner", stage: "2", desc: "Step-by-step guide to Claude's tool use capabilities including tool definition and response handling." },
  { title: "LangChain Quickstart", url: "https://python.langchain.com/docs/get_started/quickstart", type: "tutorial", difficulty: "intermediate", stage: "3", desc: "Build your first LangChain chain. Covers models, prompts, output parsers, and retrieval." },
  { title: "LangGraph Introduction", url: "https://langchain-ai.github.io/langgraph/tutorials/introduction/", type: "tutorial", difficulty: "intermediate", stage: "5-6", desc: "Build a stateful agent with LangGraph. Covers nodes, edges, state, and tool integration." },
  { title: "MCP Quickstart", url: "https://modelcontextprotocol.io/quickstart", type: "tutorial", difficulty: "advanced", stage: "6", desc: "Build your first MCP server and client. Covers tools, resources, and the protocol handshake." },

  // Videos
  { title: "Andrej Karpathy -- Let's build GPT from scratch", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY", type: "video", difficulty: "intermediate", stage: "0-1", desc: "2-hour deep dive building a GPT from scratch in Python. Covers tokenization, attention, and training." },
  { title: "3Blue1Brown -- But what is a GPT?", url: "https://www.youtube.com/watch?v=wjZofJX0v4M", type: "video", difficulty: "beginner", stage: "0-1", desc: "Visual and intuitive explanation of how large language models work. Excellent for building intuition." },
  { title: "LangChain YouTube Channel", url: "https://www.youtube.com/@LangChain", type: "video", difficulty: "intermediate", stage: "3-5", desc: "Official LangChain tutorials, walkthroughs, and feature deep dives. Updated regularly." },
  { title: "AI Jason -- Agent Tutorials", url: "https://www.youtube.com/@AIJasonZ", type: "video", difficulty: "intermediate", stage: "3-6", desc: "Practical agent-building tutorials covering CrewAI, LangGraph, and real-world agent patterns." },
  { title: "Building Effective Agents -- Anthropic", url: "https://www.anthropic.com/research/building-effective-agents", type: "video", difficulty: "intermediate", stage: "3-5", desc: "Anthropic's guide to agent design patterns including prompt chaining, routing, and orchestration." },
];

const typeFilters = ["all", "docs", "tutorial", "paper", "github", "course", "video"];
const difficultyFilters = ["all", "beginner", "intermediate", "advanced"];

const typeIcon: Record<string, string> = {
  docs: "\u{1F4C4}",
  tutorial: "\u{1F4DD}",
  paper: "\u{1F4C4}",
  course: "\u{1F393}",
  github: "\u{1F419}",
  video: "\u{1F3A5}",
};

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function ResourceList() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filtered = resources.filter((r) => {
    if (typeFilter !== "all" && r.type !== typeFilter) return false;
    if (difficultyFilter !== "all" && r.difficulty !== difficultyFilter) return false;
    return true;
  });

  return (
    <>
      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div>
          <span className="text-sm font-medium text-gray-700 mr-3">Type:</span>
          <div className="inline-flex flex-wrap gap-2">
            {typeFilters.map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  typeFilter === t
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {t === "all" ? "All Types" : `${typeIcon[t] ?? ""} ${t}`}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="text-sm font-medium text-gray-700 mr-3">Difficulty:</span>
          <div className="inline-flex flex-wrap gap-2">
            {difficultyFilters.map((d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  difficultyFilter === d
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {d === "all" ? "All Levels" : d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Showing {filtered.length} of {resources.length} resources
      </p>

      <div className="space-y-4">
        {filtered.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className="text-xl">{typeIcon[r.type] ?? "\u{1F4C4}"}</span>
                <div>
                  <h3 className="font-semibold text-primary-600">{r.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{r.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[r.difficulty]}`}>
                  {r.difficulty}
                </span>
                <span className="text-xs text-gray-400">Stage {r.stage}</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No resources match the selected filters. Try adjusting your criteria.
        </div>
      )}
    </>
  );
}
