import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Roadmap",
  description: "Your journey from AI Agent beginner to practitioner",
};

const stages = [
  { id: 0, title: "Prerequisites", desc: "Python, APIs, JSON, CLI basics", color: "border-gray-300" },
  { id: 1, title: "LLM & Agent Basics", desc: "What is an LLM, what is an Agent, Agent vs Chatbot", color: "border-green-300" },
  { id: 2, title: "Tool Use & Function Calling", desc: "Defining tools, tool calling flow, error handling", color: "border-green-300" },
  { id: 3, title: "ReAct & Planning", desc: "Thought/Action/Observation, chain-of-thought, planning", color: "border-blue-300" },
  { id: 4, title: "Memory & Reflection", desc: "Short/long-term memory, conversation history, self-correction", color: "border-blue-300" },
  { id: 5, title: "RAG Agent", desc: "Document loading, chunking, embedding, vector search", color: "border-blue-300" },
  { id: 6, title: "Multi-Agent Workflow", desc: "Agent architectures, task decomposition, coordination", color: "border-purple-300" },
  { id: 7, title: "Engineering & Deployment", desc: "Evaluation, guardrails, human-in-the-loop, production", color: "border-purple-300" },
  { id: 8, title: "Real Applications", desc: "Coding agents, research agents, browser agents, case studies", color: "border-orange-300" },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Learning Roadmap</h1>
      <p className="text-gray-600 mb-12">
        A 9-stage journey from zero knowledge to building real AI Agent applications.
      </p>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-8">
          {stages.map((stage) => (
            <div key={stage.id} className="relative flex gap-6">
              <div className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 ${stage.color} bg-white text-lg font-bold`}>
                {stage.id}
              </div>
              <div className="flex-1 rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <span className="text-xs font-semibold text-gray-400 uppercase">
                  Stage {stage.id}
                </span>
                <h3 className="mt-1 text-lg font-bold">{stage.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
