import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Seed Concepts
  const concepts = [
    { slug: "what-is-an-agent", title: "What is an AI Agent", summary: "An AI Agent is an autonomous system that can perceive its environment, make decisions, and take actions to achieve goals. Unlike simple chatbots, agents can use tools, maintain memory, and plan multi-step solutions.", stage: 1, difficulty: "beginner", order: 1 },
    { slug: "agent-vs-chatbot", title: "Agent vs Chatbot", summary: "While chatbots respond to messages, agents can reason, plan, use tools, and take autonomous actions. The key difference is agency — the ability to decide what to do next.", stage: 1, difficulty: "beginner", order: 2 },
    { slug: "tool-use", title: "Tool Use", summary: "Tool use allows agents to interact with external systems — APIs, databases, file systems, and more. This extends an agent's capabilities beyond text generation.", stage: 2, difficulty: "beginner", order: 3 },
    { slug: "function-calling", title: "Function Calling", summary: "Function calling is the mechanism by which LLMs output structured calls to predefined functions. It's the foundation for reliable tool use in agent systems.", stage: 2, difficulty: "beginner", order: 4 },
    { slug: "planning", title: "Planning", summary: "Planning is the ability to break complex tasks into ordered sub-tasks. Agents use planning to decompose goals, create action sequences, and track progress.", stage: 3, difficulty: "intermediate", order: 5 },
    { slug: "memory", title: "Memory", summary: "Memory systems allow agents to retain information across interactions. Short-term memory holds conversation context; long-term memory stores knowledge persistently.", stage: 4, difficulty: "intermediate", order: 6 },
    { slug: "reflection", title: "Reflection", summary: "Reflection is the agent's ability to evaluate its own outputs and decisions. It enables self-correction, quality improvement, and learning from mistakes.", stage: 4, difficulty: "intermediate", order: 7 },
    { slug: "rag", title: "RAG (Retrieval-Augmented Generation)", summary: "RAG enhances LLM responses by retrieving relevant documents from a knowledge base before generating answers. It grounds responses in factual data.", stage: 5, difficulty: "intermediate", order: 8 },
    { slug: "agentic-rag", title: "Agentic RAG", summary: "Agentic RAG goes beyond simple retrieval — agents actively decide what to retrieve, how to query, and when to search, making the retrieval process itself intelligent.", stage: 5, difficulty: "intermediate", order: 9 },
    { slug: "multi-agent", title: "Multi-Agent Systems", summary: "Multi-agent systems use multiple specialized agents working together. Each agent handles a sub-task, enabling complex workflows through collaboration.", stage: 6, difficulty: "advanced", order: 10 },
    { slug: "mcp", title: "MCP (Model Context Protocol)", summary: "MCP is a standardized protocol for connecting AI models to external tools and data sources. It provides a universal interface for agent-tool communication.", stage: 6, difficulty: "advanced", order: 11 },
    { slug: "context-engineering", title: "Context Engineering", summary: "Context engineering is the practice of designing what information an LLM sees — system prompts, retrieved documents, conversation history — to maximize output quality.", stage: 7, difficulty: "advanced", order: 12 },
    { slug: "evaluation", title: "Evaluation", summary: "Evaluation measures agent performance across accuracy, latency, cost, and safety. It includes benchmarks, human review, and automated testing pipelines.", stage: 7, difficulty: "advanced", order: 13 },
    { slug: "human-in-the-loop", title: "Human-in-the-loop", summary: "HITL designs keep humans in the decision loop for critical actions. This balances agent autonomy with safety, using approval gates and review workflows.", stage: 7, difficulty: "intermediate", order: 14 },
    { slug: "guardrails", title: "Guardrails", summary: "Guardrails are safety constraints that limit agent behavior — input validation, output filtering, action restrictions, and cost caps to prevent harmful or wasteful actions.", stage: 7, difficulty: "intermediate", order: 15 },
  ];

  for (const concept of concepts) {
    await prisma.concept.upsert({
      where: { slug: concept.slug },
      update: concept,
      create: concept,
    });
  }
  console.log(`✅ Seeded ${concepts.length} concepts`);

  // Seed Practices
  const practices = [
    { slug: "minimal-chatbot", title: "Minimal LLM Chatbot", summary: "Build a simple chatbot using the OpenAI API. Learn the basics of prompt engineering, message formatting, and conversation flow.", stage: 1, difficulty: "beginner", order: 1 },
    { slug: "tool-using-agent", title: "Tool-using Agent", summary: "Create an agent that can call external tools — web search, calculator, file system. Learn function calling and tool orchestration.", stage: 2, difficulty: "beginner", order: 2 },
    { slug: "react-agent", title: "ReAct Agent", summary: "Implement the ReAct (Reasoning + Acting) pattern. Build an agent that reasons about what to do, takes actions, and observes results iteratively.", stage: 3, difficulty: "intermediate", order: 3 },
    { slug: "rag-agent", title: "RAG Agent", summary: "Build a Retrieval-Augmented Generation agent that searches a knowledge base and generates grounded answers with citations.", stage: 5, difficulty: "intermediate", order: 4 },
    { slug: "multi-agent-workflow", title: "Multi-Agent Workflow", summary: "Create a multi-agent system where specialized agents collaborate on complex tasks — a researcher, writer, and reviewer working together.", stage: 6, difficulty: "advanced", order: 5 },
  ];

  for (const practice of practices) {
    await prisma.practice.upsert({
      where: { slug: practice.slug },
      update: practice,
      create: practice,
    });
  }
  console.log(`✅ Seeded ${practices.length} practices`);

  // Seed Frameworks
  const frameworks = [
    { name: "LangChain", description: "The most popular framework for building LLM applications. Provides chains, agents, memory, and integrations with hundreds of tools and data sources.", url: "https://langchain.com", pros: '["Rich ecosystem","Extensive integrations","Large community","Well documented"]', cons: '["Steep learning curve","Heavy abstraction","Frequent API changes"]', language: "Python", category: "general" },
    { name: "LangGraph", description: "A framework for building stateful, multi-actor agent systems. Uses graph-based workflows for complex agent orchestration with cycles and persistence.", url: "https://langchain-ai.github.io/langgraph/", pros: '["Graph-based workflows","Built-in persistence","Great for multi-agent","Type-safe"]', cons: '["Complex for simple tasks","Requires LangChain knowledge","Newer ecosystem"]', language: "Python", category: "orchestration" },
    { name: "LlamaIndex", description: "A data framework for building LLM applications over custom data. Specializes in data ingestion, indexing, and retrieval for RAG applications.", url: "https://llamaindex.ai", pros: '["Best-in-class RAG","Data connectors","Flexible indexing","Good docs"]', cons: '["Less agent-focused","Can be complex","Python-centric"]', language: "Python", category: "rag" },
    { name: "CrewAI", description: "A framework for orchestrating role-playing AI agents. Agents have roles, goals, and backstories, and collaborate on tasks in structured crews.", url: "https://crewai.com", pros: '["Intuitive role-based design","Easy multi-agent setup","Good abstractions"]', cons: '["Less flexible for custom flows","Newer ecosystem","Limited tool integrations"]', language: "Python", category: "multi-agent" },
    { name: "AutoGen", description: "Microsoft's framework for multi-agent conversation. Agents communicate through messages and can be composed into complex workflows.", url: "https://github.com/microsoft/autogen", pros: '["Multi-agent conversations","Microsoft backing","Flexible composition","Code execution"]', cons: '["Verbose configuration","Documentation gaps","Complex for beginners"]', language: "Python", category: "multi-agent" },
    { name: "OpenAI Agents SDK", description: "OpenAI's official SDK for building agentic applications. Provides tools for function calling, code interpretation, and file search.", url: "https://platform.openai.com/docs", pros: '["Official OpenAI support","Simple API","Built-in tools","Well maintained"]', cons: '["OpenAI lock-in","Less flexible","Limited agent patterns"]', language: "Python", category: "general" },
    { name: "Claude Code", description: "Anthropic's CLI-based AI coding agent. Operates directly in the terminal with file editing, search, and multi-agent capabilities.", url: "https://docs.anthropic.com/en/docs/claude-code", pros: '["Terminal-native","File editing","Multi-agent support","MCP integration"]', cons: '["CLI-only interface","Anthropic model focused","Token-intensive"]', language: "TypeScript", category: "coding" },
    { name: "Browser-use", description: "A framework for building web-browsing agents. Agents can navigate websites, fill forms, click buttons, and extract information from web pages.", url: "https://browser-use.com", pros: '["Web automation","Visual understanding","Easy setup","Active development"]', cons: '["Web-only use case","Reliability issues","Performance overhead"]', language: "Python", category: "web" },
    { name: "OpenHands", description: "An open-source platform for AI software developers. Agents can write code, run commands, and interact with development environments.", url: "https://github.com/All-Hands-AI/OpenHands", pros: '["Full dev environment","Open source","Docker sandboxing","Active community"]', cons: '["Resource heavy","Setup complexity","Slower execution"]', language: "Python", category: "coding" },
  ];

  for (const framework of frameworks) {
    await prisma.framework.upsert({
      where: { name: framework.name },
      update: framework,
      create: framework,
    });
  }
  console.log(`✅ Seeded ${frameworks.length} frameworks`);

  // Seed Applications
  const applications = [
    { slug: "customer-support", title: "Customer Support Agents", summary: "AI agents handling customer inquiries, ticket routing, FAQ responses, and escalation to human agents. They reduce response time and handle repetitive queries.", domain: "business", order: 1 },
    { slug: "coding-assistant", title: "Coding Assistants", summary: "AI agents that help developers write, debug, and refactor code. They understand codebases, suggest fixes, and can implement features autonomously.", domain: "development", order: 2 },
    { slug: "research-agent", title: "Research Agents", summary: "Agents that gather, synthesize, and report information from multiple sources. They can search the web, read papers, and produce structured summaries.", domain: "research", order: 3 },
    { slug: "data-analysis", title: "Data Analysis Agents", summary: "Agents that explore datasets, generate visualizations, run statistical analyses, and produce insights. They transform raw data into actionable intelligence.", domain: "analytics", order: 4 },
    { slug: "content-creation", title: "Content Creation Agents", summary: "Agents that write articles, social media posts, marketing copy, and documentation. They maintain brand voice and can adapt content for different platforms.", domain: "marketing", order: 5 },
    { slug: "workflow-automation", title: "Workflow Automation", summary: "Agents that automate multi-step business processes — onboarding, approvals, data entry, and report generation — by orchestrating multiple tools and APIs.", domain: "operations", order: 6 },
    { slug: "education-tutor", title: "Education & Tutoring", summary: "Agents that teach concepts, assess understanding, provide feedback, and adapt teaching strategies. They personalize learning paths for individual students.", domain: "education", order: 7 },
    { slug: "personal-assistant", title: "Personal Assistants", summary: "General-purpose agents that manage calendars, emails, reminders, and daily tasks. They learn user preferences and proactively suggest actions.", domain: "productivity", order: 8 },
  ];

  for (const app of applications) {
    await prisma.application.upsert({
      where: { slug: app.slug },
      update: app,
      create: app,
    });
  }
  console.log(`✅ Seeded ${applications.length} applications`);

  // Seed Roadmap Stages
  const stages = [
    { stageNumber: 0, title: "Prerequisites", description: "Build the foundational programming skills needed for everything that follows.", topics: '["Python fundamentals","HTTP & REST API basics","Command-line proficiency","Optional: JavaScript/TypeScript","Package management"]', resources: '["Python Official Tutorial","freeCodeCamp APIs for Beginners"]', estimatedTime: "1-2 weeks", prerequisites: "None", order: 0 },
    { stageNumber: 1, title: "LLM Fundamentals", description: "Understand how Large Language Models work — prompts, tokens, temperature, and the basics of conversational AI.", topics: '["How LLMs work","Prompt engineering basics","Temperature and sampling","Token limits and context windows","API usage (OpenAI, Anthropic)"]', resources: '["OpenAI Prompt Engineering Guide","Anthropic Claude docs"]', estimatedTime: "1-2 weeks", prerequisites: "Stage 0", order: 1 },
    { stageNumber: 2, title: "Tools & Function Calling", description: "Learn how agents interact with external tools through structured function calls.", topics: '["Function calling basics","Tool schema design","Error handling for tools","API integrations","Structured output"]', resources: '["OpenAI Function Calling docs","LangChain Tools docs"]', estimatedTime: "1-2 weeks", prerequisites: "Stage 1", order: 2 },
    { stageNumber: 3, title: "Planning & Reasoning", description: "Master agent planning patterns — ReAct, chain-of-thought, and task decomposition.", topics: '["ReAct pattern","Chain-of-thought","Task decomposition","Plan-and-execute","Tree of thoughts"]', resources: '["ReAct paper","LangChain Agents docs"]', estimatedTime: "2-3 weeks", prerequisites: "Stage 2", order: 3 },
    { stageNumber: 4, title: "Memory & Reflection", description: "Build agents that remember context and learn from their own outputs.", topics: '["Short-term memory","Long-term memory","Vector stores","Reflection patterns","Self-correction"]', resources: '["Memory in LangGraph","Reflection agents guide"]', estimatedTime: "2-3 weeks", prerequisites: "Stage 3", order: 4 },
    { stageNumber: 5, title: "RAG & Knowledge", description: "Implement Retrieval-Augmented Generation to ground agent responses in real data.", topics: '["RAG architecture","Document loading & chunking","Embedding models","Vector databases","Agentic RAG"]', resources: '["LlamaIndex RAG guide","RAG from scratch series"]', estimatedTime: "2-3 weeks", prerequisites: "Stage 4", order: 5 },
    { stageNumber: 6, title: "Multi-Agent Systems", description: "Orchestrate multiple specialized agents working together on complex tasks.", topics: '["Multi-agent architectures","Agent communication","CrewAI & AutoGen","LangGraph workflows","MCP protocol"]', resources: '["CrewAI docs","AutoGen tutorials","MCP specification"]', estimatedTime: "3-4 weeks", prerequisites: "Stage 5", order: 6 },
    { stageNumber: 7, title: "Agent Engineering", description: "Apply production engineering practices — evaluation, guardrails, context engineering, and observability.", topics: '["Evaluation frameworks","Guardrails & safety","Context engineering","Observability & tracing","Cost optimization"]', resources: '["Agent evaluation guide","Guardrails AI docs"]', estimatedTime: "2-3 weeks", prerequisites: "Stage 6", order: 7 },
    { stageNumber: 8, title: "Real Applications", description: "Build and deploy real agent applications — from prototype to production.", topics: '["Application architecture","Deployment patterns","User experience design","Monitoring & alerting","Iterating with feedback"]', resources: '["Production agent guides","Deployment best practices"]', estimatedTime: "3-4 weeks", prerequisites: "Stage 7", order: 8 },
  ];

  for (const stage of stages) {
    await prisma.roadmapStage.upsert({
      where: { stageNumber: stage.stageNumber },
      update: stage,
      create: stage,
    });
  }
  console.log(`✅ Seeded ${stages.length} roadmap stages`);

  // Seed Resources
  const resources = [
    { title: "OpenAI Function Calling Guide", url: "https://platform.openai.com/docs/guides/function-calling", type: "tutorial", difficulty: "beginner", stage: "stage-2", description: "Official OpenAI guide to function calling — the foundation for tool use in agents." },
    { title: "Anthropic Claude Documentation", url: "https://docs.anthropic.com", type: "tutorial", difficulty: "beginner", stage: "stage-1", description: "Comprehensive documentation for Claude models, including tool use and multi-turn conversations." },
    { title: "LangChain Documentation", url: "https://python.langchain.com", type: "tutorial", difficulty: "intermediate", stage: "stage-3", description: "Full documentation for LangChain — agents, chains, tools, memory, and integrations." },
    { title: "ReAct: Synergizing Reasoning and Acting", url: "https://arxiv.org/abs/2210.03629", type: "paper", difficulty: "intermediate", stage: "stage-3", description: "The foundational paper on the ReAct pattern for agents that reason and act." },
    { title: "RAG from Scratch", url: "https://github.com/langchain-ai/rag-from-scratch", type: "github", difficulty: "intermediate", stage: "stage-5", description: "A tutorial series building RAG from the ground up with LangChain." },
    { title: "CrewAI Documentation", url: "https://docs.crewai.com", type: "tutorial", difficulty: "intermediate", stage: "stage-6", description: "Guide to building multi-agent systems with role-based agents in CrewAI." },
    { title: "Building Effective Agents (Anthropic)", url: "https://docs.anthropic.com/en/docs/build-with-claude/agentic-systems", type: "tutorial", difficulty: "advanced", stage: "stage-7", description: "Anthropic's guide to building effective agent systems with Claude." },
    { title: "MCP Specification", url: "https://modelcontextprotocol.io", type: "tutorial", difficulty: "advanced", stage: "stage-6", description: "The Model Context Protocol specification for standardized agent-tool communication." },
  ];

  for (const resource of resources) {
    const existing = await prisma.resource.findFirst({ where: { title: resource.title } });
    if (!existing) {
      await prisma.resource.create({ data: { ...resource, published: true } });
    }
  }
  console.log(`✅ Seeded ${resources.length} resources`);

  // Build search index
  const allConcepts = await prisma.concept.findMany({ where: { published: true } });
  const allPractices = await prisma.practice.findMany({ where: { published: true } });
  const allResources = await prisma.resource.findMany({ where: { published: true } });
  const allFrameworks = await prisma.framework.findMany({ where: { published: true } });
  const allApps = await prisma.application.findMany({ where: { published: true } });

  await prisma.searchIndex.deleteMany();

  const searchEntries = [
    ...allConcepts.map((c) => ({ entityType: "concept", entityId: c.id, title: c.title, summary: c.summary, difficulty: c.difficulty, type: "concept" })),
    ...allPractices.map((p) => ({ entityType: "practice", entityId: p.id, title: p.title, summary: p.summary, difficulty: p.difficulty, type: "practice" })),
    ...allResources.map((r) => ({ entityType: "resource", entityId: r.id, title: r.title, summary: r.description, difficulty: r.difficulty, type: r.type })),
    ...allFrameworks.map((f) => ({ entityType: "framework", entityId: f.id, title: f.name, summary: f.description, difficulty: "", type: "framework" })),
    ...allApps.map((a) => ({ entityType: "application", entityId: a.id, title: a.title, summary: a.summary, difficulty: "", type: "application" })),
  ];

  for (const entry of searchEntries) {
    await prisma.searchIndex.create({ data: entry });
  }
  console.log(`✅ Built search index with ${searchEntries.length} entries`);

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
