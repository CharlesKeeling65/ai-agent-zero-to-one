import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Areas",
  description: "Real-world AI Agent application domains and use cases",
};

const applications = [
  { slug: "coding-agent", title: "Coding Agent", icon: "💻", desc: "AI agents that write, debug, and deploy code autonomously", tools: "Claude Code, Cursor, Devin, GitHub Copilot" },
  { slug: "research-agent", title: "Research Agent", icon: "🔬", desc: "Agents that search, read papers, and synthesize findings", tools: "Perplexity, Elicit, custom research agents" },
  { slug: "data-analysis", title: "Data Analysis Agent", icon: "📊", desc: "Agents that explore datasets, run analyses, and generate reports", tools: "ChatGPT Code Interpreter, Julius AI" },
  { slug: "browser-agent", title: "Browser Agent", icon: "🌐", desc: "Agents that navigate websites, fill forms, and extract data", tools: "Browser-use, WebVoyager" },
  { slug: "personal-assistant", title: "Personal Assistant", icon: "🤖", desc: "General-purpose agents for scheduling, email, and daily tasks", tools: "Siri, Google Assistant, custom agents" },
  { slug: "enterprise-workflow", title: "Enterprise Workflow", icon: "🏢", desc: "Agents that automate business processes and workflows", tools: "Zapier AI, Make, custom enterprise agents" },
  { slug: "customer-support", title: "Customer Support", icon: "💬", desc: "Agents that handle customer inquiries and resolve issues", tools: "Intercom, Zendesk AI, custom support bots" },
  { slug: "document-processing", title: "Document Processing", icon: "📄", desc: "Agents that read, summarize, and extract from documents", tools: "LlamaParse, custom document agents" },
];

export default function ApplicationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Application Areas</h1>
      <p className="text-gray-600 mb-12">
        Real-world domains where AI Agents are making an impact.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {applications.map((app) => (
          <div
            key={app.slug}
            className="rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{app.icon}</span>
              <h3 className="text-lg font-semibold">{app.title}</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">{app.desc}</p>
            <p className="text-xs text-gray-500">
              <strong>Representative tools:</strong> {app.tools}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
