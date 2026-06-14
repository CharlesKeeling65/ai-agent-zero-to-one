import type { Metadata } from "next";

const conceptData: Record<string, { title: string; content: string }> = {
  "what-is-an-agent": {
    title: "What is an AI Agent",
    content: `An AI Agent is an autonomous system that can perceive its environment, make decisions, and take actions to achieve specific goals.

**Key characteristics:**
- **Autonomy**: Acts independently without step-by-step human instructions
- **Goal-oriented**: Works toward defined objectives
- **Tool use**: Can interact with external tools and APIs
- **Reasoning**: Can break down complex tasks into steps
- **Memory**: Can maintain context across interactions

**Mental Model**: Think of an AI Agent as a smart assistant that doesn't just answer questions — it can plan, search, calculate, and take actions to complete tasks.

**Example**: A coding agent that reads a bug report, searches the codebase, identifies the issue, writes a fix, and runs tests — all autonomously.`,
  },
  "agent-vs-chatbot": {
    title: "Agent vs Chatbot",
    content: `A chatbot responds to messages. An agent takes actions.

**Chatbot**: Input → LLM → Output (single turn or conversation)
**Agent**: Input → LLM → Plan → Tools → Observe → Iterate → Output

Key differences:
- Chatbots are reactive; agents are proactive
- Chatbots generate text; agents generate actions
- Chatbots have no tool access; agents use tools
- Chatbots follow scripts; agents reason and plan

Most modern "chatbots" are actually agents with tool access. The line is blurring.`,
  },
  "tool-use": {
    title: "Tool Use",
    content: `Tool Use is the ability of an AI Agent to interact with external functions, APIs, or services.

Tools extend what an agent can do beyond text generation:
- Search the web
- Query a database
- Call an API
- Execute code
- Read/write files

The agent decides WHEN and WHICH tool to use based on the task.`,
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = conceptData[slug];
  return { title: concept?.title ?? "Concept" };
}

export default async function ConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const concept = conceptData[slug];

  if (!concept) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-bold">Concept not found</h1>
        <p className="mt-4 text-gray-600">
          This concept page is coming soon.{" "}
          <a href="/concepts" className="text-primary-600 underline">
            Back to concepts
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <a href="/concepts" className="text-sm text-primary-600 hover:underline">
        ← Back to Concepts
      </a>
      <h1 className="mt-4 text-3xl font-bold">{concept.title}</h1>
      <div className="prose mt-8">
        {concept.content.split("\n\n").map((p, i) => {
          if (p.startsWith("**") && p.includes("**:")) {
            const parts = p.split("**:");
            return (
              <div key={i} className="my-4">
                <strong>{parts[0].replace(/\*\*/g, "")}:</strong>
                <span>{parts[1]}</span>
              </div>
            );
          }
          if (p.startsWith("- ")) {
            return (
              <ul key={i} className="my-4 ml-6 list-disc space-y-1">
                {p.split("\n").map((item, j) => (
                  <li key={j}>{item.replace(/^- /, "")}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{p}</p>;
        })}
      </div>
    </div>
  );
}
