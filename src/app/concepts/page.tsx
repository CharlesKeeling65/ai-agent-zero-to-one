import type { Metadata } from "next";
import ConceptsGrid from "@/components/ConceptsGrid";

export const metadata: Metadata = {
  title: "Core Concepts",
  description: "Essential AI Agent concepts explained for beginners",
};

const concepts = [
  // Stage 1: Foundations
  { slug: "what-is-an-agent", title: "What is an AI Agent", stage: 1, difficulty: "beginner" },
  { slug: "agent-vs-chatbot", title: "Agent vs Chatbot", stage: 1, difficulty: "beginner" },
  // Stage 2: Tools
  { slug: "tool-use", title: "Tool Use", stage: 2, difficulty: "beginner" },
  { slug: "function-calling", title: "Function Calling", stage: 2, difficulty: "beginner" },
  { slug: "structured-output", title: "Structured Output", stage: 2, difficulty: "beginner" },
  // Stage 3: Reasoning
  { slug: "planning", title: "Planning", stage: 3, difficulty: "intermediate" },
  // Stage 4: Learning
  { slug: "memory", title: "Memory", stage: 4, difficulty: "intermediate" },
  { slug: "reflection", title: "Reflection", stage: 4, difficulty: "intermediate" },
  // Stage 5: Knowledge
  { slug: "rag", title: "RAG (Retrieval-Augmented Generation)", stage: 5, difficulty: "intermediate" },
  { slug: "agentic-rag", title: "Agentic RAG", stage: 5, difficulty: "intermediate" },
  // Stage 6: Collaboration
  { slug: "multi-agent", title: "Multi-Agent Systems", stage: 6, difficulty: "advanced" },
  { slug: "mcp", title: "MCP (Model Context Protocol)", stage: 6, difficulty: "advanced" },
  // Stage 7: Engineering
  { slug: "context-engineering", title: "Context Engineering", stage: 7, difficulty: "advanced" },
  { slug: "evaluation", title: "Evaluation", stage: 7, difficulty: "advanced" },
  { slug: "human-in-the-loop", title: "Human-in-the-loop", stage: 7, difficulty: "intermediate" },
  { slug: "guardrails", title: "Guardrails", stage: 7, difficulty: "intermediate" },
  { slug: "agentic-workflow", title: "Agentic Workflow", stage: 7, difficulty: "advanced" },
  { slug: "prompt-caching", title: "Prompt Caching", stage: 7, difficulty: "intermediate" },
  // Stage 8: Frontier (2025-2026)
  { slug: "a2a", title: "A2A (Agent-to-Agent Protocol)", stage: 8, difficulty: "advanced" },
  { slug: "computer-use", title: "Computer Use", stage: 8, difficulty: "advanced" },
  { slug: "vibe-coding", title: "Vibe Coding", stage: 8, difficulty: "intermediate" },
  { slug: "agent-ops", title: "Agent Ops", stage: 8, difficulty: "advanced" },
];

export default function ConceptsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Core Concepts</h1>
      <p className="text-gray-600 mb-12">
        22 essential AI Agent concepts from foundations to 2025-2026 frontier technologies.
      </p>

      <ConceptsGrid concepts={concepts} />
    </div>
  );
}
