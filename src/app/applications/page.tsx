import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Areas",
  description: "Real-world AI Agent application domains, architectures, and use cases",
};

const applications = [
  {
    slug: "coding-agent",
    title: "Coding Agent",
    icon: "💻",
    whatItIs:
      "Autonomous agents that write, debug, refactor, test, and deploy code. They operate in terminal or IDE environments, read codebases, run commands, and iterate on errors — much like a junior developer.",
    whyAgent:
      "Software engineering requires multi-step reasoning, tool use (file editors, terminals, test runners), and self-correction when tests fail. A single LLM call cannot handle the feedback loop; an agent loop with reflection is essential.",
    architecture:
      "LLM core + file system tools + terminal/shell access + browser (optional) + memory (conversation + codebase embeddings). Typically uses a ReAct or plan-and-execute loop with error-driven reflection.",
    tools: "Claude Code, Cursor, Devin, OpenHands, SWE-agent, Aider, GitHub Copilot Workspace",
    limitations:
      "Struggles with large codebases (>100 files), ambiguous requirements, and novel architectural decisions. Cannot replace human code review for security-critical code.",
    future:
      "Deeper IDE integration, multi-repo awareness, automated code review, and continuous background agents that maintain codebases proactively.",
  },
  {
    slug: "research-agent",
    title: "Research Agent",
    icon: "🔬",
    whatItIs:
      "Agents that search the web, read academic papers, synthesize findings from multiple sources, and produce structured research reports. They combine retrieval with reasoning to answer complex questions.",
    whyAgent:
      "Research requires iterative search — an initial query leads to new questions, which require new searches. Agents can chain searches, cross-reference sources, and build structured knowledge over many steps.",
    architecture:
      "LLM core + web search API + paper databases (arXiv, Semantic Scholar) + PDF reader + summarization + citation tracking. Often uses a multi-step search-refine-synthesize loop.",
    tools: "Perplexity, Elicit, Google Deep Research, custom LangChain research agents, Semantic Scholar API",
    limitations:
      "Cannot access paywalled content reliably. May hallucinate citations or misrepresent paper conclusions. Struggles with very recent preprints that lack metadata.",
    future:
      "Better source verification, multi-modal research (images, tables, equations), and collaborative research agents that divide sub-topics among specialized workers.",
  },
  {
    slug: "data-analysis",
    title: "Data Analysis Agent",
    icon: "📊",
    whatItIs:
      "Agents that explore datasets, run statistical analyses, generate visualizations, and produce insight reports. They can write and execute Python/R code to manipulate data and produce charts.",
    whyAgent:
      "Data analysis is iterative: explore data, form hypotheses, test them, refine. Agents can loop through code execution, inspect outputs, and adjust their approach — something a single prompt cannot do.",
    architecture:
      "LLM core + code interpreter (sandboxed Python) + data file access + visualization libraries (matplotlib, plotly) + memory of previous analysis steps.",
    tools: "ChatGPT Code Interpreter, Julius AI, custom PandasAI agents, Jupyter-integrated agents",
    limitations:
      "May produce misleading statistics without understanding data context. Sandbox limitations restrict large dataset processing. Cannot replace domain expertise for interpretation.",
    future:
      "Natural language data pipelines, automated anomaly detection agents, and integration with business intelligence dashboards for continuous monitoring.",
  },
  {
    slug: "browser-agent",
    title: "Browser Agent",
    icon: "🌐",
    whatItIs:
      "Agents that control a real web browser — navigating pages, clicking buttons, filling forms, extracting data, and completing multi-step web tasks. They understand page structure visually and semantically.",
    whyAgent:
      "Web tasks require sequential actions with branching based on page state (e.g., CAPTCHAs, dynamic content). Agents can observe the page, decide the next action, and adapt when unexpected elements appear.",
    architecture:
      "LLM core + browser automation (Playwright/Puppeteer) + visual understanding (screenshots + DOM analysis) + action space (click, type, scroll, navigate) + retry logic.",
    tools: "Browser-use, WebVoyager, Playwright-based custom agents, Selenium + LLM wrappers",
    limitations:
      "Fragile on dynamic sites, slow compared to API calls, cannot bypass sophisticated anti-bot measures. High token cost from processing page screenshots.",
    future:
      "More robust visual understanding, integration with browser extensions, and specialized agents for common workflows (e-commerce, government forms, booking).",
  },
  {
    slug: "personal-assistant",
    title: "Personal Assistant",
    icon: "🤖",
    whatItIs:
      "General-purpose agents that manage scheduling, email drafting, reminders, task lists, and daily information needs. They integrate with calendar, email, and productivity tools to act on your behalf.",
    whyAgent:
      "Personal tasks span multiple apps and require context about your preferences, schedule, and priorities. An agent that maintains persistent memory and can call multiple tools is more useful than isolated chatbot responses.",
    architecture:
      "LLM core + calendar API + email API + task management API + persistent user profile/memory + notification system. Often uses function calling to interact with external services.",
    tools: "Siri, Google Assistant, custom LangChain agents, Zapier-connected chatbots, Microsoft Copilot",
    limitations:
      "Privacy concerns with access to personal data. Error tolerance is low (wrong meeting time = real consequences). Limited ability to handle ambiguous or emotional requests.",
    future:
      "Proactive assistants that anticipate needs, multi-modal interaction (voice + screen), and secure on-device processing for privacy-sensitive tasks.",
  },
  {
    slug: "enterprise-workflow",
    title: "Enterprise Workflow",
    icon: "🏢",
    whatItIs:
      "Agents that automate complex business processes: invoice processing, employee onboarding, procurement approvals, compliance checks, and cross-department coordination. They orchestrate multiple systems and human approvals.",
    whyAgent:
      "Enterprise workflows involve conditional logic, multiple stakeholders, and integration across systems (ERP, CRM, HR). Agents can handle the glue logic between systems and route decisions appropriately.",
    architecture:
      "LLM core + workflow engine + enterprise APIs (Salesforce, SAP, Workday) + approval routing + audit logging + human-in-the-loop gates. Often built on LangGraph or similar stateful orchestration.",
    tools: "Zapier AI, Make, Microsoft Power Automate + Copilot, custom enterprise agents built on LangGraph",
    limitations:
      "High compliance and audit requirements slow adoption. Integration with legacy systems is difficult. Errors in financial or legal workflows carry real risk.",
    future:
      "Domain-specific enterprise agents pre-trained on industry workflows, better audit trails, and regulatory-aware decision making.",
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    icon: "💬",
    whatItIs:
      "Agents that handle customer inquiries, resolve common issues, route tickets to the right team, and escalate complex cases. They combine knowledge base retrieval with conversational ability.",
    whyAgent:
      "Support requires understanding context from conversation history, retrieving relevant knowledge, and deciding when to escalate. Agents can handle the initial triage and resolve common issues autonomously.",
    architecture:
      "LLM core + knowledge base (RAG) + ticket system API + customer history database + escalation logic + sentiment analysis. Often uses retrieval-augmented generation over support documentation.",
    tools: "Intercom Fin, Zendesk AI, Ada, custom RAG-based support agents, Freshdesk Freddy AI",
    limitations:
      "Customers often prefer human agents for complex or emotional issues. Hallucinated answers damage trust. Requires careful guardrails to avoid making promises the company cannot keep.",
    future:
      "Seamless human-agent handoff, multi-channel support (chat, email, voice), and proactive issue detection before customers contact support.",
  },
  {
    slug: "document-processing",
    title: "Document Processing",
    icon: "📄",
    whatItIs:
      "Agents that read, parse, summarize, extract key information, and classify documents — including PDFs, contracts, invoices, medical records, and legal filings. They handle multi-page, multi-format documents.",
    whyAgent:
      "Document processing requires multiple steps: OCR/extraction, parsing structure, identifying key fields, cross-referencing with rules, and flagging exceptions. An agent can adapt its approach based on document type.",
    architecture:
      "LLM core + PDF/document parser (LlamaParse, Unstructured) + OCR + structured output extraction + validation rules + database storage. Often uses vision models for scanned documents.",
    tools: "LlamaParse, Unstructured, custom document agents, Azure Document Intelligence, AWS Textract + LLM",
    limitations:
      "Struggles with handwritten text, poor scan quality, and documents with unusual layouts. May miss subtle legal nuances. Processing long documents is token-intensive.",
    future:
      "Multi-modal document understanding (text + tables + images + handwriting), specialized legal/medical/financial agents, and real-time document collaboration agents.",
  },
];

export default function ApplicationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Application Areas</h1>
      <p className="text-gray-600 mb-12">
        Real-world domains where AI Agents are making an impact. Each area explores why agents
        (not just LLMs) fit the problem, typical architectures, representative tools, and open challenges.
      </p>

      <div className="space-y-8">
        {applications.map((app) => (
          <section
            key={app.slug}
            className="rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{app.icon}</span>
              <h2 className="text-xl font-semibold">{app.title}</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-1">What It Is</h3>
                <p className="text-sm text-gray-600 mb-4">{app.whatItIs}</p>

                <h3 className="text-sm font-semibold text-gray-800 mb-1">Why Agent Fits</h3>
                <p className="text-sm text-gray-600 mb-4">{app.whyAgent}</p>

                <h3 className="text-sm font-semibold text-gray-800 mb-1">Typical Architecture</h3>
                <p className="text-sm text-gray-600">{app.architecture}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-1">Representative Tools</h3>
                <p className="text-sm text-gray-600 mb-4">{app.tools}</p>

                <h3 className="text-sm font-semibold text-gray-800 mb-1">Limitations</h3>
                <p className="text-sm text-gray-600 mb-4">{app.limitations}</p>

                <h3 className="text-sm font-semibold text-gray-800 mb-1">Future Direction</h3>
                <p className="text-sm text-gray-600">{app.future}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
