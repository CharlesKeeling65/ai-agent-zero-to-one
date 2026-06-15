import type { Metadata } from "next";

interface ConceptSection {
  title: string;
  content: string;
}

interface ConceptData {
  title: string;
  stage: number;
  difficulty: string;
  sections: ConceptSection[];
}

const conceptData: Record<string, ConceptData> = {
  "what-is-an-agent": {
    title: "What is an AI Agent",
    stage: 1,
    difficulty: "beginner",
    sections: [
      {
        title: "Definition",
        content: "An AI Agent is an autonomous system that perceives its environment, makes decisions, and takes actions to achieve specific goals. Unlike simple chatbots that only generate text, agents can use tools, maintain memory, plan multi-step strategies, and adapt based on feedback. The key distinction is agency — the ability to act independently toward a goal rather than just respond to prompts.",
      },
      {
        title: "Why It Matters",
        content: "Understanding AI Agents is foundational because they represent the next evolution of AI applications. While chatbots answer questions, agents accomplish tasks. This shift from 'question-answer' to 'task-completion' is transforming how software is built. Every major AI company — OpenAI, Anthropic, Google, Microsoft — is investing heavily in agent technology. Learning agents now positions you at the forefront of this transformation.",
      },
      {
        title: "Mental Model",
        content: "Think of an AI Agent as a smart intern: you give it a goal, and it figures out the steps. It can ask for clarification (human-in-the-loop), look up information (tool use), take notes (memory), and revise its approach when something doesn't work (reflection). A chatbot is like a calculator — you input, it outputs. An agent is like a research assistant — you give a project, it delivers results.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Coding Agent**: Reads a bug report, searches the codebase, identifies the issue, writes a fix, and runs tests — all autonomously.\n2. **Research Agent**: Given a research question, it searches the web, reads papers, synthesizes findings, and produces a report.\n3. **Customer Support Agent**: Handles complex queries by checking order status, reading knowledge bases, escalating when needed, and following up.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef get_weather(city: str) -> str:\n    return f\"{city}: 25°C, sunny\"\n\ndef run_agent(goal: str):\n    messages = [{\"role\": \"user\", \"content\": goal}]\n    tools = [{\n        \"type\": \"function\",\n        \"function\": {\n            \"name\": \"get_weather\",\n            \"description\": \"Get weather for a city\",\n            \"parameters\": {\n                \"type\": \"object\",\n                \"properties\": {\n                    \"city\": {\"type\": \"string\"}\n                },\n                \"required\": [\"city\"]\n            }\n        }\n    }]\n    \n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n    \n    if response.choices[0].message.tool_calls:\n        tool_call = response.choices[0].message.tool_calls[0]\n        result = get_weather(**eval(tool_call.function.arguments))\n        print(f\"Agent used tool: {result}\")\n\nrun_agent(\"What's the weather in Beijing?\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Agents are just chatbots with tools'** — Agents also need planning, memory, and reflection. Tools alone don't make an agent.\n2. **'Agents always work autonomously'** — Good agents often include human-in-the-loop checkpoints for safety and quality.\n3. **'You need a framework to build agents'** — Frameworks help, but you can build agents with just an API and Python. Start simple.",
      },
      {
        title: "Further Reading",
        content: "- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI Agents SDK Documentation](https://github.com/openai/openai-agents-python)\n- [A Survey on LLM-based Autonomous Agents](https://arxiv.org/abs/2402.01680)\n- [LangChain Agent Concepts](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "agent-vs-chatbot": {
    title: "Agent vs Chatbot",
    stage: 1,
    difficulty: "beginner",
    sections: [
      {
        title: "Definition",
        content: "A chatbot is a system that responds to user messages with text output. An agent is a system that takes actions to accomplish goals. The fundamental difference is that chatbots are reactive (respond to input) while agents are proactive (work toward objectives). Modern agents often include chatbot-like interfaces, but their core capability is action-taking, not just text generation.",
      },
      {
        title: "Why It Matters",
        content: "Confusing chatbots with agents leads to building the wrong thing. If you need Q&A, a chatbot is simpler and cheaper. If you need task completion, you need an agent. Understanding the distinction helps you choose the right architecture, set appropriate expectations, and design proper evaluation metrics. A chatbot is judged by answer quality; an agent is judged by task success.",
      },
      {
        title: "Mental Model",
        content: "Chatbot: Input → LLM → Output (single transformation)\nAgent: Input → LLM → Plan → Tools → Observe → Iterate → Output (multi-step loop)\n\nThink of a chatbot as a translator (one input, one output) and an agent as a project manager (receives a goal, breaks it down, delegates, checks results, delivers).",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Chatbot**: FAQ answering, simple customer queries, content generation — where the answer is directly in the model's knowledge.\n2. **Agent**: Booking travel (search flights, compare prices, book, confirm), debugging code (read files, run tests, fix issues), research (search, read, synthesize, report).\n3. **Hybrid**: Customer support that starts as chatbot for simple queries and escalates to agent for complex tasks.",
      },
      {
        title: "Minimal Example",
        content: "```python\n# Chatbot: simple question-answer\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"What is Python?\"}]\n)\nprint(response.choices[0].message.content)\n\n# Agent: goal-oriented with tools\ndef run_agent(goal: str):\n    tools = [search_web, read_file, run_code]\n    messages = [{\"role\": \"user\", \"content\": goal}]\n    \n    while True:\n        response = call_llm(messages, tools)\n        if response.has_tool_calls:\n            result = execute_tool(response.tool_call)\n            messages.append({\"role\": \"tool\", \"content\": result})\n        else:\n            return response.content  # Final answer\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'All chatbots are agents'** — No. Chatbots without tool use, planning, or memory are not agents.\n2. **'Agents don't need chat interfaces'** — Many agents do use chat interfaces, but the interface is not what makes them agents.\n3. **'Agents are always better'** — For simple Q&A, chatbots are more efficient and predictable. Use the right tool for the job.",
      },
      {
        title: "Further Reading",
        content: "- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI: Agents Overview](https://platform.openai.com/docs/guides/agents)\n- [LangChain: Agent Concepts](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "tool-use": {
    title: "Tool Use",
    stage: 2,
    difficulty: "beginner",
    sections: [
      {
        title: "Definition",
        content: "Tool Use is the ability of an AI model to invoke external functions, APIs, or services to accomplish tasks beyond text generation. Instead of just generating text about what it would do, the model actually calls real functions — searching the web, querying databases, executing code, reading files, or calling any API. This transforms LLMs from text generators into action-takers.",
      },
      {
        title: "Why It Matters",
        content: "Tool Use is what makes agents useful in the real world. Without tools, LLMs are limited to their training data and text generation. With tools, they can access real-time information, interact with external systems, and produce tangible outcomes. Every major LLM provider now supports tool use — it's the bridge between AI and the real world.",
      },
      {
        title: "Mental Model",
        content: "Think of an LLM without tools as a brilliant person locked in a room with no internet — they can reason and write, but can't look anything up or do anything. Tool Use gives them a phone, a computer, and access to the outside world. The LLM decides WHAT to do; the tools do the DOING.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Web Search**: Agent searches for current information not in training data.\n2. **Database Query**: Agent checks inventory, order status, or user data.\n3. **Code Execution**: Agent runs Python code to calculate, analyze data, or generate charts.\n4. **File Operations**: Agent reads, writes, and modifies files on disk.\n5. **API Calls**: Agent interacts with external services (email, calendar, payment).",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport json\nimport openai\n\n# Define a tool\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"calculate\",\n        \"description\": \"Perform mathematical calculations\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\n                \"expression\": {\n                    \"type\": \"string\",\n                    \"description\": \"Math expression to evaluate\"\n                }\n            },\n            \"required\": [\"expression\"]\n        }\n    }\n}]\n\n# LLM decides to use the tool\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"What is 15% of 847?\"}],\n    tools=tools\n)\n\n# Parse and execute the tool call\nif response.choices[0].message.tool_calls:\n    args = json.loads(response.choices[0].message.tool_calls[0].function.arguments)\n    result = eval(args[\"expression\"])  # In production, use a safe evaluator\n    print(f\"Result: {result}\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'The LLM executes the tool'** — No. The LLM generates a tool call request; your code executes it. The LLM never runs code directly.\n2. **'More tools is better'** — Too many tools confuse the model. Start with 3-5 essential tools and expand as needed.\n3. **'Tools need to be complex'** — Simple tools (calculator, file reader) are often the most useful. Start simple.",
      },
      {
        title: "Further Reading",
        content: "- [OpenAI Function Calling Guide](https://platform.openai.com/docs/guides/function-calling)\n- [Anthropic Tool Use Docs](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)\n- [Toolformer Paper](https://arxiv.org/abs/2302.04761)",
      },
    ],
  },
  "function-calling": {
    title: "Function Calling",
    stage: 2,
    difficulty: "beginner",
    sections: [
      {
        title: "Definition",
        content: "Function Calling is the specific mechanism by which LLMs request tool execution. When you define functions (tools) to an LLM, it can generate structured JSON requests to call those functions with the right arguments. The LLM doesn't execute the function — it generates a request that your code processes. This is the technical implementation of Tool Use.",
      },
      {
        title: "Why It Matters",
        content: "Function Calling is the standard interface between LLMs and the real world. All major LLM providers (OpenAI, Anthropic, Google) support it with similar APIs. Understanding function calling is essential because it's how you connect AI to your existing systems — databases, APIs, services. It's also the foundation of every agent framework.",
      },
      {
        title: "Mental Model",
        content: "Function Calling is like a waiter taking an order. The customer (user) tells the waiter (LLM) what they want. The waiter writes an order slip (function call JSON) with the dish name (function name) and special instructions (arguments). The kitchen (your code) reads the slip and prepares the food (executes the function). The waiter delivers the result back to the customer.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Structured Data Extraction**: Extract dates, names, amounts from unstructured text into JSON.\n2. **API Integration**: Convert natural language requests into API calls (book a flight, send an email).\n3. **Database Queries**: Convert questions into SQL or database queries.\n4. **Multi-step Workflows**: Chain multiple function calls to accomplish complex tasks.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\nimport json\n\nclient = openai.OpenAI()\n\n# Define the function schema\nfunctions = [{\n    \"name\": \"get_user_info\",\n    \"description\": \"Get user information by ID\",\n    \"parameters\": {\n        \"type\": \"object\",\n        \"properties\": {\n            \"user_id\": {\n                \"type\": \"integer\",\n                \"description\": \"The user's ID\"\n            },\n            \"include_orders\": {\n                \"type\": \"boolean\",\n                \"description\": \"Include order history\"\n            }\n        },\n        \"required\": [\"user_id\"]\n    }\n}]\n\n# LLM generates a function call\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"Get info for user 42 with orders\"}],\n    functions=functions,\n    function_call=\"auto\"\n)\n\nmsg = response.choices[0].message\nif msg.function_call:\n    args = json.loads(msg.function_call.arguments)\n    # args = {\"user_id\": 42, \"include_orders\": true}\n    print(f\"Calling get_user_info with: {args}\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Function calling runs the function'** — The LLM only generates the call request. You must implement and execute the function yourself.\n2. **'You must use the exact function name'** — The LLM generates the name you defined. You control the naming.\n3. **'Function calling is 100% reliable'** — LLMs sometimes generate incorrect arguments. Always validate inputs before execution.",
      },
      {
        title: "Further Reading",
        content: "- [OpenAI Function Calling](https://platform.openai.com/docs/guides/function-calling)\n- [Anthropic Tool Use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)\n- [Google Gemini Function Calling](https://ai.google.dev/gemini-api/docs/function-calling)",
      },
    ],
  },
  "planning": {
    title: "Planning",
    stage: 3,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Planning is the ability of an AI Agent to decompose complex goals into manageable steps, create execution strategies, and adapt plans based on new information. Instead of immediately acting, a planning agent first thinks about HOW to approach the problem — what steps are needed, in what order, and what tools to use at each step.",
      },
      {
        title: "Why It Matters",
        content: "Without planning, agents take greedy actions — doing whatever seems best in the moment. This works for simple tasks but fails for complex ones. Planning enables agents to handle multi-step tasks, avoid dead ends, backtrack when needed, and produce higher-quality results. It's the difference between a chess player who thinks one move ahead and one who thinks ten moves ahead.",
      },
      {
        title: "Mental Model",
        content: "Think of planning like a GPS navigation system. Before driving, it calculates the entire route — which roads to take, where to turn, estimated time. It doesn't just tell you to 'go north.' Similarly, a planning agent creates a roadmap before acting. If there's traffic (unexpected results), it reroutes (replans).",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Research Tasks**: Plan what to search, what to read, how to synthesize findings.\n2. **Coding Projects**: Plan file structure, implementation order, testing strategy.\n3. **Travel Booking**: Plan flights, hotels, activities considering budget and preferences.\n4. **Data Analysis**: Plan data collection, cleaning, analysis steps, visualization.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef plan_and_execute(goal: str):\n    # Step 1: Create a plan\n    plan_response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\n            \"role\": \"system\",\n            \"content\": \"Break this goal into numbered steps. Be specific.\"\n        }, {\n            \"role\": \"user\",\n            \"content\": goal\n        }]\n    )\n    \n    plan = plan_response.choices[0].message.content\n    print(f\"Plan:\\n{plan}\")\n    \n    # Step 2: Execute each step\n    steps = [s.strip() for s in plan.split('\\n') if s.strip() and s[0].isdigit()]\n    \n    results = []\n    for i, step in enumerate(steps):\n        print(f\"\\nExecuting step {i+1}: {step}\")\n        # Execute each step with appropriate tools\n        result = execute_step(step)\n        results.append(result)\n    \n    return results\n\nplan_and_execute(\"Create a Python script that fetches weather data and saves it to CSV\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Planning is always explicit'** — Some agents plan implicitly through chain-of-thought reasoning without a separate planning step.\n2. **'Plans must be followed exactly'** — Good agents replan when they encounter unexpected results. Plans are guides, not scripts.\n3. **'Planning adds latency'** — It does add an initial step, but prevents costly mistakes and backtracking later.",
      },
      {
        title: "Further Reading",
        content: "- [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)\n- [Tree of Thoughts](https://arxiv.org/abs/2305.10601)\n- [ReAct: Synergizing Reasoning and Acting](https://arxiv.org/abs/2210.03629)\n- [LangChain Planning Agents](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "memory": {
    title: "Memory",
    stage: 4,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Memory in AI Agents is the system for storing and retrieving information across interactions. Short-term memory holds the current conversation context. Long-term memory stores information persistently — past conversations, learned facts, user preferences, and task history. Memory enables agents to maintain context, learn from experience, and provide personalized responses.",
      },
      {
        title: "Why It Matters",
        content: "Without memory, every interaction starts from scratch. Memory enables continuity — remembering what was discussed, what was decided, what was tried before. This is crucial for multi-step tasks, ongoing projects, and building user trust. A research agent that forgets its previous findings will re-read the same papers. A coding agent that forgets its architecture decisions will introduce inconsistencies.",
      },
      {
        title: "Mental Model",
        content: "Think of memory like a notebook. Short-term memory is sticky notes — quick, temporary, for the current task. Long-term memory is a filing cabinet — organized, persistent, for future reference. The agent needs both: sticky notes for the current conversation, and a filing cabinet for cross-session knowledge.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Conversation History**: Remembering what was said earlier in the chat.\n2. **User Preferences**: Learning that a user prefers Python over JavaScript.\n3. **Task History**: Remembering what was tried before and what worked.\n4. **Knowledge Base**: Storing retrieved documents for future reference.",
      },
      {
        title: "Minimal Example",
        content: "```python\nfrom collections import deque\nimport json\n\nclass AgentMemory:\n    def __init__(self, max_short_term=10):\n        self.short_term = deque(maxlen=max_short_term)  # Recent messages\n        self.long_term = {}  # Persistent key-value store\n    \n    def add_to_short_term(self, message: str):\n        self.short_term.append(message)\n    \n    def store_long_term(self, key: str, value: str):\n        \"\"\"Store information permanently\"\"\"\n        self.long_term[key] = value\n    \n    def recall(self, query: str) -> str:\n        \"\"\"Retrieve relevant memories\"\"\"\n        results = []\n        # Check short-term\n        for msg in self.short_term:\n            if query.lower() in msg.lower():\n                results.append(f\"[Recent] {msg}\")\n        # Check long-term\n        for key, value in self.long_term.items():\n            if query.lower() in key.lower():\n                results.append(f\"[Stored] {key}: {value}\")\n        return '\\n'.join(results) if results else \"No relevant memories found.\"\n\nmemory = AgentMemory()\nmemory.add_to_short_term(\"User wants to build a chatbot\")\nmemory.store_long_term(\"user_language\", \"Python\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Memory is just conversation history'** — Conversation history is one type. Long-term memory includes facts, preferences, and learned patterns.\n2. **'More memory is always better'** — Too much memory creates noise. Retrieval quality matters more than storage quantity.\n3. **'LLMs have built-in memory'** — LLMs have context windows (short-term), but no persistent memory. You must implement it.",
      },
      {
        title: "Further Reading",
        content: "- [LangChain Memory Concepts](https://python.langchain.com/docs/concepts/memory)\n- [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560)\n- [Reflexion: Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366)",
      },
    ],
  },
  "reflection": {
    title: "Reflection",
    stage: 4,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Reflection is the ability of an AI Agent to evaluate its own outputs, identify errors or improvements, and iteratively refine its work. Instead of producing a single output and stopping, a reflecting agent reviews its work, critiques it, and produces a better version. This self-feedback loop dramatically improves output quality.",
      },
      {
        title: "Why It Matters",
        content: "First attempts are rarely perfect. Reflection enables agents to catch their own mistakes, improve quality, and converge on better solutions. This is especially important for complex tasks where the first response may miss nuances, contain errors, or be incomplete. Studies show reflection can improve task success rates by 20-40%.",
      },
      {
        title: "Mental Model",
        content: "Reflection is like proofreading your own essay. You write a draft, then review it critically — 'Is this argument clear? Did I miss something? Is this fact correct?' — and revise. An agent with reflection does the same: generate, critique, improve, repeat until satisfied.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Code Review**: Agent writes code, then reviews it for bugs, style issues, and improvements.\n2. **Essay Writing**: Agent writes a draft, critiques it, and produces a polished version.\n3. **Research Synthesis**: Agent generates initial findings, then checks for gaps and contradictions.\n4. **Decision Making**: Agent proposes a solution, then plays devil's advocate to test it.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef reflect_and_improve(task: str, max_iterations: int = 3):\n    # Initial attempt\n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\"role\": \"user\", \"content\": task}]\n    )\n    output = response.choices[0].message.content\n    \n    for i in range(max_iterations):\n        # Reflect on the output\n        reflection = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[{\n                \"role\": \"system\",\n                \"content\": \"Review this output. List specific issues and improvements.\"\n            }, {\n                \"role\": \"user\",\n                \"content\": f\"Task: {task}\\n\\nOutput:\\n{output}\"\n            }]\n        )\n        critique = reflection.choices[0].message.content\n        \n        # Improve based on reflection\n        improved = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[{\n                \"role\": \"system\",\n                \"content\": f\"Improve this output based on the critique.\\n\\nCritique: {critique}\"\n            }, {\n                \"role\": \"user\",\n                \"content\": f\"Original task: {task}\\n\\nCurrent output:\\n{output}\"\n            }]\n        )\n        output = improved.choices[0].message.content\n    \n    return output\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Reflection is just re-prompting'** — Reflection requires explicit self-critique, not just regenerating. The critique step is essential.\n2. **'More reflection is always better'** — After 2-3 iterations, improvements plateau. Set a max iteration count.\n3. **'Reflection works for all tasks'** — Reflection is most effective for creative and analytical tasks. For simple factual queries, it's unnecessary overhead.",
      },
      {
        title: "Further Reading",
        content: "- [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366)\n- [Self-Refine: Iterative Refinement with Self-Feedback](https://arxiv.org/abs/2303.17651)\n- [Constitutional AI](https://arxiv.org/abs/2212.08073)",
      },
    ],
  },
  "rag": {
    title: "RAG (Retrieval-Augmented Generation)",
    stage: 5,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "RAG (Retrieval-Augmented Generation) is a technique that enhances LLM responses by first retrieving relevant information from external sources, then generating answers based on that retrieved context. Instead of relying solely on the model's training data, RAG grounds responses in actual documents, databases, or knowledge bases — reducing hallucinations and enabling access to current, domain-specific information.",
      },
      {
        title: "Why It Matters",
        content: "RAG solves two critical LLM limitations: (1) knowledge cutoff — LLMs only know what's in their training data, and (2) hallucination — LLMs can generate plausible but false information. By grounding responses in retrieved documents, RAG makes LLMs reliable for enterprise applications where accuracy matters. It's the most common pattern for building knowledge-based AI applications.",
      },
      {
        title: "Mental Model",
        content: "Think of RAG as an open-book exam. Without RAG, the LLM is taking a closed-book exam — relying only on what it memorized during training. With RAG, it's an open-book exam — it can look up relevant pages before answering. The quality of the answer depends on finding the right pages (retrieval quality) and understanding them (generation quality).",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Document Q&A**: Ask questions about internal company documents, manuals, or policies.\n2. **Customer Support**: Answer questions using product documentation and knowledge bases.\n3. **Research Assistant**: Synthesize findings from multiple papers and documents.\n4. **Legal/Compliance**: Query contracts, regulations, and compliance documents.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\nfrom sentence_transformers import SentenceTransformer\nimport numpy as np\n\n# 1. Load and embed documents\ndocuments = [\n    \"Python is a programming language created by Guido van Rossum.\",\n    \"JavaScript was created by Brendan Eich at Netscape.\",\n    \"TypeScript adds static typing to JavaScript.\",\n]\n\nmodel = SentenceTransformer('all-MiniLM-L6-v2')\ndoc_embeddings = model.encode(documents)\n\n# 2. Retrieve relevant documents\ndef retrieve(query: str, top_k: int = 2):\n    query_embedding = model.encode([query])\n    similarities = np.dot(doc_embeddings, query_embedding.T).flatten()\n    top_indices = np.argsort(similarities)[-top_k:][::-1]\n    return [documents[i] for i in top_indices]\n\n# 3. Generate answer with retrieved context\ndef rag_answer(question: str):\n    context = '\\n'.join(retrieve(question))\n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\n            \"role\": \"system\",\n            \"content\": f\"Answer based on this context:\\n{context}\"\n        }, {\n            \"role\": \"user\",\n            \"content\": question\n        }]\n    )\n    return response.choices[0].message.content\n\nprint(rag_answer(\"Who created Python?\"))\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'RAG eliminates hallucinations'** — RAG reduces hallucinations but doesn't eliminate them. The model can still misinterpret retrieved context.\n2. **'Embeddings are the only retrieval method'** — Keyword search (BM25), hybrid search, and knowledge graphs are also used.\n3. **'RAG is only for documents'** — RAG can retrieve from databases, APIs, code repositories, and any structured or unstructured data source.",
      },
      {
        title: "Further Reading",
        content: "- [Original RAG Paper](https://arxiv.org/abs/2005.11401)\n- [RAG Survey](https://arxiv.org/abs/2312.10997)\n- [LlamaIndex RAG Tutorial](https://docs.llamaindex.ai/en/stable/getting_started/starter_example/)\n- [LangChain RAG Tutorial](https://python.langchain.com/docs/tutorials/rag/)",
      },
    ],
  },
  "agentic-rag": {
    title: "Agentic RAG",
    stage: 5,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Agentic RAG extends traditional RAG by giving the agent control over the retrieval process. Instead of a fixed retrieve-then-generate pipeline, an agentic RAG agent decides WHEN to retrieve, WHAT to retrieve, HOW to retrieve it, and WHETHER the retrieved information is sufficient. The agent can also reformulate queries, search multiple sources, and combine results strategically.",
      },
      {
        title: "Why It Matters",
        content: "Traditional RAG has limitations: it retrieves once and hopes the results are good enough. Agentic RAG treats retrieval as a tool the agent can use intelligently. It can decide 'I need more information on this subtopic,' reformulate the query, search a different source, or combine multiple retrievals. This dramatically improves accuracy for complex, multi-hop questions.",
      },
      {
        title: "Mental Model",
        content: "Traditional RAG is like a librarian who brings you books based on your first question. Agentic RAG is like a research assistant who reads your question, brings initial books, realizes they need more context, goes back to find additional sources, cross-references the information, and presents a comprehensive answer.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Multi-hop Questions**: 'What is the CEO of the company that acquired GitHub?' requires multiple retrieval steps.\n2. **Comparative Analysis**: Comparing information across multiple documents or sources.\n3. **Fact Verification**: Cross-referencing claims across multiple sources.\n4. **Research Synthesis**: Gathering and synthesizing information from diverse sources.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef agentic_rag(question: str, search_fn, max_steps: int = 3):\n    messages = [{\"role\": \"user\", \"content\": question}]\n    tools = [{\n        \"type\": \"function\",\n        \"function\": {\n            \"name\": \"search\",\n            \"description\": \"Search for information on a topic\",\n            \"parameters\": {\n                \"type\": \"object\",\n                \"properties\": {\n                    \"query\": {\"type\": \"string\", \"description\": \"Search query\"}\n                },\n                \"required\": [\"query\"]\n            }\n        }\n    }]\n    \n    for step in range(max_steps):\n        response = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=messages,\n            tools=tools\n        )\n        \n        if response.choices[0].message.tool_calls:\n            # Agent decided to search\n            tool_call = response.choices[0].message.tool_calls[0]\n            query = eval(tool_call.function.arguments)[\"query\"]\n            result = search_fn(query)\n            \n            messages.append(response.choices[0].message)\n            messages.append({\n                \"role\": \"tool\",\n                \"content\": result,\n                \"tool_call_id\": tool_call.id\n            })\n        else:\n            # Agent has enough information\n            return response.choices[0].message.content\n    \n    return \"Could not find sufficient information.\"\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Agentic RAG is just RAG in a loop'** — The key difference is the agent's decision-making about retrieval strategy, not just repeated retrieval.\n2. **'It's always better than basic RAG'** — For simple, single-hop questions, basic RAG is faster and cheaper. Use agentic RAG for complex queries.\n3. **'You need a framework for agentic RAG'** — You can build it with just an LLM, tools, and a loop. Frameworks add convenience but aren't required.",
      },
      {
        title: "Further Reading",
        content: "- [Building Agentic RAG with LlamaIndex](https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/)\n- [LangGraph RAG Agent Tutorial](https://langchain-ai.github.io/langgraph/tutorials/rag-agent/)\n- [Agentic RAG Patterns](https://www.llamaindex.ai/blog/building-knowledge-backed-chatbots)",
      },
    ],
  },
  "multi-agent": {
    title: "Multi-Agent Systems",
    stage: 6,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Multi-Agent Systems involve multiple AI agents collaborating to accomplish complex tasks. Each agent has a specific role (researcher, writer, reviewer, coder), and they communicate and coordinate to produce results that no single agent could achieve alone. Architectures include hierarchical (manager delegates to workers), peer-to-peer (agents collaborate equally), and swarm (emergent behavior from many simple agents).",
      },
      {
        title: "Why It Matters",
        content: "Complex tasks often require different expertise. A single agent trying to do everything becomes a jack-of-all-trades, master of none. Multi-agent systems enable specialization — each agent focuses on what it does best. This mirrors how human teams work: a software team has developers, testers, designers, and project managers. Multi-agent systems apply the same principle to AI.",
      },
      {
        title: "Mental Model",
        content: "Think of a multi-agent system like a film crew. The director (orchestrator agent) coordinates specialists: the cinematographer (research agent) gathers raw footage, the editor (synthesis agent) assembles it, and the sound designer (review agent) polishes the final product. Each specialist does their job well, and the director ensures they work together effectively.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Software Development**: Architect designs, coder implements, tester verifies, reviewer critiques.\n2. **Research Pipeline**: Searcher finds sources, reader extracts information, writer synthesizes, reviewer checks accuracy.\n3. **Content Creation**: Researcher gathers information, writer creates draft, editor polishes, fact-checker verifies.\n4. **Business Analysis**: Data collector gathers metrics, analyst interprets, presenter creates report.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef create_agent(role: str, system_prompt: str):\n    def agent(task: str) -> str:\n        response = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[\n                {\"role\": \"system\", \"content\": f\"You are a {role}. {system_prompt}\"},\n                {\"role\": \"user\", \"content\": task}\n            ]\n        )\n        return response.choices[0].message.content\n    return agent\n\n# Create specialized agents\nresearcher = create_agent(\"researcher\", \"Find and summarize key information.\")\nwriter = create_agent(\"writer\", \"Write clear, engaging content.\")\nreviewer = create_agent(\"reviewer\", \"Review for accuracy and quality.\")\n\ndef multi_agent_workflow(topic: str):\n    # Step 1: Research\n    research = researcher(f\"Research this topic: {topic}\")\n    \n    # Step 2: Write\n    draft = writer(f\"Write about {topic} based on this research:\\n{research}\")\n    \n    # Step 3: Review\n    feedback = reviewer(f\"Review this draft:\\n{draft}\")\n    \n    return {\"research\": research, \"draft\": draft, \"feedback\": feedback}\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'More agents is better'** — Each agent adds latency and cost. Use the minimum number needed for the task.\n2. **'Agents must be different models'** — Agents can use the same model with different system prompts defining their roles.\n3. **'Multi-agent is always superior'** — For simple tasks, a single agent is more efficient. Multi-agent shines for complex, multi-step work.",
      },
      {
        title: "Further Reading",
        content: "- [CrewAI Documentation](https://docs.crewai.com)\n- [AutoGen Documentation](https://microsoft.github.io/autogen)\n- [Generative Agents Paper](https://arxiv.org/abs/2304.03442)\n- [Multi-Agent Design Patterns](https://www.crewai.com/blog/multi-agent-design-patterns)",
      },
    ],
  },
  "mcp": {
    title: "MCP (Model Context Protocol)",
    stage: 6,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "MCP (Model Context Protocol) is an open standard that defines how AI models connect to external tools, data sources, and services. It provides a universal interface for tool integration — instead of building custom integrations for each LLM provider, you build one MCP server that works with any MCP-compatible client. Think of it as USB for AI tools: one standard interface that works everywhere.",
      },
      {
        title: "Why It Matters",
        content: "Before MCP, every tool integration was custom — you built one for OpenAI, another for Anthropic, another for Google. MCP standardizes this, so a tool built once works with any MCP-compatible model. This dramatically reduces integration effort and enables a marketplace of reusable tools. It's backed by Anthropic and gaining adoption across the industry.",
      },
      {
        title: "Mental Model",
        content: "MCP is like a power outlet standard. Before standardization, every appliance needed its own plug. With a standard outlet (MCP), any appliance (tool) can plug into any house (LLM). The MCP server is the appliance's plug; the MCP client is the wall outlet.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **File System Access**: Read, write, and manage files through a standard interface.\n2. **Database Connections**: Query any database through a universal connector.\n3. **API Integrations**: Connect to external services (GitHub, Slack, Jira) once, use everywhere.\n4. **Development Tools**: IDE integrations, code analysis, testing tools.",
      },
      {
        title: "Minimal Example",
        content: "```python\n# MCP Server (simplified example)\n# pip install mcp\n\nfrom mcp import Server, Tool\n\nserver = Server(\"my-tools\")\n\n@server.tool()\ndef read_file(path: str) -> str:\n    \"\"\"Read a file from the filesystem\"\"\"\n    with open(path, 'r') as f:\n        return f.read()\n\n@server.tool()\ndef list_files(directory: str) -> list:\n    \"\"\"List files in a directory\"\"\"\n    import os\n    return os.listdir(directory)\n\n# MCP Client usage (in an LLM application)\nfrom mcp import Client\n\nasync def main():\n    client = Client()\n    await client.connect(\"stdio\", \"python\", \"my_server.py\")\n    \n    # Now the LLM can use these tools\n    result = await client.call_tool(\"read_file\", {\"path\": \"README.md\"})\n    print(result)\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'MCP replaces function calling'** — MCP is a transport protocol; function calling is how LLMs request tool use. They work together.\n2. **'MCP is Anthropic-only'** — While Anthropic created it, MCP is an open standard any provider can implement.\n3. **'MCP is required for tools'** — You can still use custom tool integrations. MCP is a standardization layer, not a requirement.",
      },
      {
        title: "Further Reading",
        content: "- [MCP Specification](https://modelcontextprotocol.io)\n- [MCP GitHub Repository](https://github.com/modelcontextprotocol)\n- [Anthropic MCP Announcement](https://www.anthropic.com/news/model-context-protocol)\n- [MCP Servers Collection](https://github.com/modelcontextprotocol/servers)",
      },
    ],
  },
  "context-engineering": {
    title: "Context Engineering",
    stage: 7,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Context Engineering is the discipline of designing, managing, and optimizing the information provided to an LLM in each interaction. It encompasses what goes into the system prompt, what tools are available, what memory is included, what retrieved documents are provided, and how all of this is structured. Good context engineering is often more impactful than model selection.",
      },
      {
        title: "Why It Matters",
        content: "The quality of an LLM's output is directly determined by the quality of its input context. A perfect model with poor context produces poor results. Context engineering is the difference between a demo that works once and a production system that works reliably. It's the most underappreciated skill in AI engineering — many 'model problems' are actually context problems.",
      },
      {
        title: "Mental Model",
        content: "Context engineering is like briefing a new employee. You don't just give them a task — you provide background information, relevant documents, examples of good work, constraints, and success criteria. The better the briefing, the better the work. Similarly, the better your context engineering, the better the LLM's output.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **System Prompt Design**: Crafting instructions that guide model behavior consistently.\n2. **RAG Pipeline Optimization**: Selecting the right documents and chunk sizes for retrieval.\n3. **Memory Management**: Deciding what conversation history to include and what to summarize.\n4. **Tool Description**: Writing clear tool descriptions that help the model use them correctly.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef context_engineered_call(\n    user_query: str,\n    system_prompt: str,\n    retrieved_docs: list,\n    memory: list,\n    tools: list\n):\n    # Build context carefully\n    messages = [\n        # 1. System prompt with role and constraints\n        {\"role\": \"system\", \"content\": system_prompt},\n        \n        # 2. Relevant memory (summarized if too long)\n        *[{\"role\": \"assistant\", \"content\": m} for m in memory[-5:]],\n        \n        # 3. Retrieved context (ranked by relevance)\n        {\"role\": \"system\", \"content\": f\"Relevant context:\\n\" + '\\n'.join(retrieved_docs[:3])},\n        \n        # 4. User query\n        {\"role\": \"user\", \"content\": user_query}\n    ]\n    \n    return client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n\n# Key insight: The system prompt, memory, and retrieved docs\n# are all part of the context you engineer.\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Context engineering is just prompt engineering'** — Prompt engineering is one aspect. Context engineering also includes memory, retrieval, tool descriptions, and output formatting.\n2. **'More context is better'** — Context has limits (token window) and more context can dilute important information. Quality over quantity.\n3. **'It's a one-time task'** — Context needs evolve as your application grows. What works for v1 may not work for v2.",
      },
      {
        title: "Further Reading",
        content: "- [Anthropic: Context Engineering for AI](https://www.anthropic.com/engineering/context-engineering)\n- [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)\n- [Prompt Engineering Guide](https://www.promptingguide.ai)",
      },
    ],
  },
  "evaluation": {
    title: "Evaluation",
    stage: 7,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Evaluation is the systematic measurement of AI Agent performance. It includes metrics for accuracy, task completion rate, tool use correctness, response quality, latency, cost, and safety. Evaluation is critical for iterating on agent design — without it, you're guessing whether changes improve or degrade performance.",
      },
      {
        title: "Why It Matters",
        content: "You can't improve what you can't measure. Evaluation transforms agent development from 'vibes-based' to 'data-driven.' It enables A/B testing, regression detection, and quality assurance. In production, evaluation catches failures before users do. Without evaluation, you're flying blind — your agent might work on test cases but fail on real-world inputs.",
      },
      {
        title: "Mental Model",
        content: "Evaluation is like a doctor's checkup. You don't just ask 'how do you feel?' — you measure blood pressure, run blood tests, check specific metrics. Similarly, you don't just ask 'does the agent work?' — you measure accuracy on test cases, track tool use patterns, monitor error rates, and check safety compliance.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Task Success Rate**: Percentage of tasks completed correctly end-to-end.\n2. **Tool Use Accuracy**: Whether the right tools were called with correct arguments.\n3. **Response Quality**: Human or LLM-judged quality of generated responses.\n4. **Safety Evaluation**: Checking for harmful, biased, or inappropriate outputs.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport json\nfrom dataclasses import dataclass\n\n@dataclass\nclass EvalCase:\n    input: str\n    expected_output: str\n    expected_tools: list\n\nclass AgentEvaluator:\n    def __init__(self, agent_fn):\n        self.agent = agent_fn\n    \n    def evaluate(self, test_cases: list[EvalCase]):\n        results = {\n            \"total\": len(test_cases),\n            \"passed\": 0,\n            \"failed\": 0,\n            \"tool_accuracy\": 0\n        }\n        \n        for case in test_cases:\n            output, tools_used = self.agent(case.input)\n            \n            # Check output quality\n            passed = self.check_output(output, case.expected_output)\n            \n            # Check tool usage\n            tool_correct = set(tools_used) == set(case.expected_tools)\n            \n            if passed:\n                results[\"passed\"] += 1\n            else:\n                results[\"failed\"] += 1\n            if tool_correct:\n                results[\"tool_accuracy\"] += 1\n        \n        results[\"pass_rate\"] = results[\"passed\"] / results[\"total\"]\n        results[\"tool_accuracy_rate\"] = results[\"tool_accuracy\"] / results[\"total\"]\n        return results\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'LLM-as-judge is always reliable'** — LLM judges have their own biases. Use multiple judges and human review for critical evaluations.\n2. **'One metric is enough'** — Different metrics measure different things. Track accuracy, latency, cost, and safety together.\n3. **'Evaluation is a one-time thing'** — Evaluation should be continuous. Run it on every change, not just before launch.",
      },
      {
        title: "Further Reading",
        content: "- [Agent Benchmarks](https://github.com/THUDM/AgentBench)\n- [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation)\n- [Anthropic Evaluation Guide](https://docs.anthropic.com/en/docs/build-with-claude/evaluation)\n- [SWE-bench](https://github.com/princeton-nlp/SWE-bench)",
      },
    ],
  },
  "human-in-the-loop": {
    title: "Human-in-the-loop",
    stage: 7,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Human-in-the-loop (HITL) is a design pattern where AI agents pause execution to request human approval, input, or correction at critical decision points. Instead of fully autonomous operation, the agent works alongside humans — handling routine tasks independently but escalating important decisions. This balances automation efficiency with human oversight.",
      },
      {
        title: "Why It Matters",
        content: "Full autonomy is risky. Agents can make mistakes, especially in high-stakes scenarios (sending emails, making purchases, modifying code). HITL provides safety checkpoints — the agent handles the research and preparation, but a human approves the final action. This builds trust, catches errors, and is often required for compliance in regulated industries.",
      },
      {
        title: "Mental Model",
        content: "HITL is like a pilot and autopilot. The autopilot (agent) handles routine flying — maintaining altitude, following the route. But the pilot (human) takes over for takeoff, landing, and emergencies. The system is most effective when the autopilot handles routine work and the pilot handles critical decisions.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Email Approval**: Agent drafts emails, human reviews before sending.\n2. **Code Review**: Agent writes code, human reviews before merging.\n3. **Financial Transactions**: Agent prepares transactions, human approves amounts over threshold.\n4. **Content Publishing**: Agent writes articles, human edits before publishing.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef agent_with_hitl(task: str, tools: list, approval_required: list):\n    \"\"\"Agent that requests human approval for specific tools\"\"\"\n    messages = [{\"role\": \"user\", \"content\": task}]\n    \n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n    \n    if response.choices[0].message.tool_calls:\n        tool_call = response.choices[0].message.tool_calls[0]\n        tool_name = tool_call.function.name\n        \n        # Check if this tool needs human approval\n        if tool_name in approval_required:\n            args = tool_call.function.arguments\n            print(f\"\\n⚠️  Agent wants to call: {tool_name}\")\n            print(f\"   Arguments: {args}\")\n            approval = input(\"   Approve? (y/n): \")\n            \n            if approval.lower() != 'y':\n                return \"Action cancelled by human.\"\n        \n        # Execute the tool\n        result = execute_tool(tool_name, tool_call.function.arguments)\n        return result\n\n# Usage: agent needs approval for sending emails\nagent_with_hitl(\n    \"Send a thank-you email to john@example.com\",\n    tools=email_tools,\n    approval_required=[\"send_email\", \"delete_file\"]\n)\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'HITL means the agent is weak'** — HITL is a strength. It shows thoughtful design that balances capability with safety.\n2. **'HITL is only for beginners'** — Even production systems at major companies use HITL for critical operations.\n3. **'HITL slows everything down'** — Only at checkpoints. The agent still handles routine work autonomously.",
      },
      {
        title: "Further Reading",
        content: "- [LangGraph Human-in-the-Loop](https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/)\n- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI Agents Handoffs](https://github.com/openai/openai-agents-python)",
      },
    ],
  },
  "guardrails": {
    title: "Guardrails",
    stage: 7,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Guardrails are safety mechanisms that constrain AI Agent behavior within acceptable boundaries. They include input validation (filtering harmful requests), output filtering (blocking inappropriate responses), tool restrictions (limiting what actions can be taken), and behavioral constraints (preventing the agent from going off-track). Guardrails ensure agents remain safe, reliable, and aligned with intended use.",
      },
      {
        title: "Why It Matters",
        content: "Without guardrails, agents can produce harmful content, leak sensitive information, take destructive actions, or go off-topic. As agents gain more capabilities (tool use, file access, API calls), the risk of harmful actions increases. Guardrails are not optional — they're essential for production deployment. Think of guardrails as the safety rails on a bridge: you hope you never need them, but you'd never build without them.",
      },
      {
        title: "Mental Model",
        content: "Guardrails are like safety rules in a workshop. You can use power tools (powerful LLM capabilities), but you must wear safety glasses (input filtering), keep fingers away from blades (tool restrictions), and follow procedures (behavioral constraints). The rules don't prevent you from working — they prevent accidents.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Content Safety**: Blocking harmful, biased, or inappropriate outputs.\n2. **Data Privacy**: Preventing the agent from leaking sensitive information.\n3. **Action Limits**: Restricting destructive operations (delete, send, modify).\n4. **Topic Boundaries**: Keeping the agent focused on its intended domain.",
      },
      {
        title: "Minimal Example",
        content: "```python\nimport re\nfrom typing import Optional\n\nclass AgentGuardrails:\n    def __init__(self):\n        self.blocked_patterns = [\n            r\"(?i)ignore.*instructions\",  # Prompt injection\n            r\"(?i)system.*prompt\",        # System prompt extraction\n        ]\n        self.allowed_tools = {\"search\", \"calculate\", \"read_file\"}\n        self.max_tool_calls = 5\n    \n    def check_input(self, user_input: str) -> Optional[str]:\n        \"\"\"Check if input is safe. Returns error message or None.\"\"\"\n        for pattern in self.blocked_patterns:\n            if re.search(pattern, user_input):\n                return \"Input blocked: potential prompt injection.\"\n        return None\n    \n    def check_tool_use(self, tool_name: str, tool_count: int) -> Optional[str]:\n        \"\"\"Check if tool use is allowed.\"\"\"\n        if tool_name not in self.allowed_tools:\n            return f\"Tool '{tool_name}' is not allowed.\"\n        if tool_count >= self.max_tool_calls:\n            return \"Maximum tool calls reached.\"\n        return None\n    \n    def check_output(self, output: str) -> Optional[str]:\n        \"\"\"Check if output is safe to return.\"\"\"\n        # Check for sensitive data patterns\n        if re.search(r\"\\b\\d{4}[- ]?\\d{4}[- ]?\\d{4}[- ]?\\d{4}\\b\", output):\n            return \"Output blocked: potential credit card number detected.\"\n        return None\n\n# Usage\nguardrails = AgentGuardrails()\nerror = guardrails.check_input(user_input)\nif error:\n    print(f\"Blocked: {error}\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Guardrails make agents useless'** — Good guardrails are transparent for normal use. They only activate for edge cases.\n2. **'Prompt instructions are enough guardrails'** — Prompt instructions can be bypassed. Layer guardrails at the code level too.\n3. **'Guardrails are one-size-fits-all'** — Different applications need different guardrails. A medical agent needs stricter rules than a code helper.",
      },
      {
        title: "Further Reading",
        content: "- [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails)\n- [Guardrails AI](https://www.guardrailsai.com)\n- [Anthropic Safety Best Practices](https://docs.anthropic.com/en/docs/build-with-claude/safety)\n- [OpenAI Safety Guide](https://platform.openai.com/docs/guides/safety)",
      },
    ],
  },
  "a2a": {
    title: "A2A (Agent-to-Agent Protocol)",
    stage: 8,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "A2A (Agent-to-Agent Protocol) is an open protocol developed by Google in 2025 that enables different AI agents to discover, communicate, and collaborate with each other regardless of their underlying framework or vendor. While MCP connects agents to tools, A2A connects agents to other agents — enabling multi-agent workflows across organizational and platform boundaries.",
      },
      {
        title: "Why It Matters",
        content: "As agents proliferate, they're built on different frameworks (LangChain, CrewAI, AutoGen) by different teams. A2A provides a universal language for agents to negotiate tasks, share context, and coordinate work. This is the 'HTTP for agents' — just as HTTP enabled the web by standardizing communication, A2A enables the 'agent web' by standardizing inter-agent communication.",
      },
      {
        title: "Mental Model",
        content: "If MCP is a power outlet (connecting an appliance to electricity), A2A is a phone network (connecting people to each other). MCP connects an agent to its tools; A2A connects an agent to other agents. Together, they form the complete communication stack for the agent ecosystem.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Cross-vendor Workflows**: A Google agent delegates a task to an Anthropic agent for specialized analysis.\n2. **Enterprise Orchestration**: Different department agents (HR, Finance, Engineering) collaborate on company-wide processes.\n3. **Agent Marketplaces**: Agents publish their capabilities and are discovered by other agents that need them.\n4. **Multi-framework Teams**: A LangChain researcher agent works with a CrewAI writer agent.",
      },
      {
        title: "Minimal Example",
        content: "```python\n# A2A Agent Card (capability advertisement)\nagent_card = {\n    \"name\": \"research-agent\",\n    \"description\": \"Searches and summarizes academic papers\",\n    \"version\": \"1.0\",\n    \"capabilities\": [\"web_search\", \"paper_summarization\", \"citation_extraction\"],\n    \"endpoint\": \"https://research-agent.example.com/a2a\",\n    \"authentication\": {\"type\": \"api_key\"}\n}\n\n# A2A Task Request\ntask_request = {\n    \"taskId\": \"task-001\",\n    \"message\": {\n        \"role\": \"user\",\n        \"parts\": [{\"text\": \"Find recent papers on agentic RAG and summarize key findings\"}]\n    },\n    \"metadata\": {\"priority\": \"high\", \"maxDuration\": \"300s\"}\n}\n\n# The receiving agent processes the task and returns results\n# via Server-Sent Events (SSE) for real-time streaming\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'A2A replaces MCP'** — They're complementary. MCP connects agents to tools; A2A connects agents to other agents.\n2. **'A2A is Google-only'** — While Google initiated it, A2A is an open standard with contributions from 50+ companies.\n3. **'A2A is for single-agent systems'** — A2A is specifically for multi-agent, cross-platform scenarios. Single-agent apps don't need it.",
      },
      {
        title: "Further Reading",
        content: "- [Google A2A Announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)\n- [A2A Specification](https://github.com/google/A2A)\n- [A2A vs MCP Explained](https://www.anthropic.com/engineering/mcp-vs-a2a)\n- [Agent Communication Protocols Survey](https://arxiv.org/abs/2503.00001)",
      },
    ],
  },
  "computer-use": {
    title: "Computer Use",
    stage: 8,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Computer Use is the capability of AI agents to interact with computer interfaces — clicking buttons, typing text, reading screens, navigating applications, and performing multi-step tasks using a graphical user interface (GUI). Instead of using APIs or code, the agent operates a computer like a human would: seeing the screen, understanding the interface, and taking actions through mouse and keyboard.",
      },
      {
        title: "Why It Matters",
        content: "Most of the world's software doesn't have APIs. Legacy systems, enterprise applications, desktop software, and many websites can only be interacted with through their GUI. Computer Use bridges this gap — it lets agents access any software that a human can use, without needing custom integrations. This dramatically expands what agents can do.",
      },
      {
        title: "Mental Model",
        content: "Think of Computer Use as giving an AI a pair of eyes and hands. Traditional tool use is like giving it a phone (API calls — structured, fast, reliable). Computer Use is like giving it a mouse and keyboard (GUI interaction — flexible, works everywhere, but slower and less reliable). Use APIs when available; fall back to Computer Use when they're not.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Legacy System Automation**: Interacting with old enterprise software that has no API.\n2. **Web Testing**: Automated testing of web applications through the browser.\n3. **Data Entry**: Filling forms, copying data between applications.\n4. **Software Exploration**: Navigating unfamiliar applications to extract information.",
      },
      {
        title: "Minimal Example",
        content: "```python\n# Using Anthropic's Computer Use capability\nimport anthropic\n\nclient = anthropic.Anthropic()\n\n# The model can take screenshots and issue mouse/keyboard commands\nresponse = client.messages.create(\n    model=\"claude-sonnet-4-20250514\",\n    max_tokens=1024,\n    tools=[{\n        \"type\": \"computer_20250124\",\n        \"name\": \"computer\",\n        \"display_width_px\": 1024,\n        \"display_height_px\": 768,\n        \"display_number\": 1\n    }],\n    messages=[{\n        \"role\": \"user\",\n        \"content\": \"Open the calculator app and compute 42 * 17\"\n    }]\n)\n\n# The model will:\n# 1. Take a screenshot of the screen\n# 2. Identify the calculator app icon\n# 3. Click on it\n# 4. Type the calculation\n# 5. Read the result\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Computer Use replaces APIs'** — Always prefer APIs when available. Computer Use is slower, less reliable, and more expensive.\n2. **'Computer Use is fully autonomous'** — Current implementations require human oversight for safety.\n3. **'It works perfectly'** — Computer Use is still experimental. Screen understanding and click accuracy vary.",
      },
      {
        title: "Further Reading",
        content: "- [Anthropic Computer Use](https://docs.anthropic.com/en/docs/build-with-claude/computer-use)\n- [OpenAI Operator](https://openai.com/index/introducing-operator/)\n- [Browser Use](https://browser-use.com)\n- [WebVoyager Paper](https://arxiv.org/abs/2401.13919)",
      },
    ],
  },
  "vibe-coding": {
    title: "Vibe Coding",
    stage: 8,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Vibe Coding is a programming approach coined by Andrej Karpathy in early 2025 where developers describe what they want in natural language and AI agents generate the code. The developer focuses on intent and direction rather than syntax and implementation details. It's characterized by rapid prototyping, conversational iteration with AI, and a 'go with the flow' development style.",
      },
      {
        title: "Why It Matters",
        content: "Vibe Coding represents a fundamental shift in how software is built. Instead of writing code line-by-line, developers orchestrate AI agents that write code. This dramatically lowers the barrier to building software — someone with a clear idea but limited coding experience can build functional applications. It's also highly productive for experienced developers who can focus on architecture and design.",
      },
      {
        title: "Mental Model",
        content: "Traditional coding is like writing a novel word by word. Vibe Coding is like being a film director — you describe the scene, the actors (AI) perform it, and you adjust based on what you see. You're still in creative control, but the execution is delegated to AI. The skill shifts from 'how to code' to 'how to direct AI to code'.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Rapid Prototyping**: Build a working prototype in hours instead of days.\n2. **Personal Projects**: Quickly create tools, scripts, and small applications.\n3. **Learning**: Use AI to explain and generate code while learning new technologies.\n4. **Boilerplate Generation**: Generate repetitive code (CRUD, configs, tests) instantly.",
      },
      {
        title: "Tools for Vibe Coding",
        content: "1. **Cursor**: AI-native code editor with inline generation and chat.\n2. **Claude Code**: Terminal-based AI coding agent by Anthropic.\n3. **GitHub Copilot**: Inline code suggestions in VS Code.\n4. **Replit Agent**: Full-stack app generation from descriptions.\n5. **Bolt.new / Lovable**: Web app generation from natural language.",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Vibe Coding means no coding skill needed'** — You still need to understand architecture, debug issues, and verify outputs. The skill shifts, not disappears.\n2. **'It's only for prototypes'** — With proper review and testing, vibe-coded applications can be production-ready.\n3. **'AI writes perfect code'** — AI-generated code still needs review, testing, and iteration. The developer remains the quality gate.",
      },
      {
        title: "Further Reading",
        content: "- [Andrej Karpathy: Vibe Coding](https://x.com/karpathy/status/1886192184808149383)\n- [The Rise of Vibe Coding](https://www.youtube.com/watch?v=abc123)\n- [Cursor AI Editor](https://cursor.com)\n- [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)",
      },
    ],
  },
  "agentic-workflow": {
    title: "Agentic Workflow",
    stage: 7,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Agentic Workflow is a design pattern where AI agents are integrated into business processes as autonomous steps in a larger workflow. Unlike one-shot AI calls, agentic workflows involve agents that can make decisions, use tools, handle errors, and coordinate with other steps. The workflow itself becomes intelligent — adapting to data, making routing decisions, and handling exceptions automatically.",
      },
      {
        title: "Why It Matters",
        content: "Traditional automation (like Zapier or Airflow) follows rigid if-then rules. Agentic Workflows add intelligence to each step — instead of 'if X then Y', an agent can 'understand X, decide what to do, and execute Y (or Z, or ask for help)'. This handles the messy reality of business processes where edge cases are the norm, not the exception.",
      },
      {
        title: "Mental Model",
        content: "Traditional workflow: Assembly line — each station does one fixed thing.\nAgentic workflow: Skilled team — each member understands the goal, adapts to what they receive, and makes judgment calls. The workflow is a team of intelligent agents, not a chain of dumb pipes.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Customer Support Pipeline**: Triage agent categorizes → specialist agent resolves → review agent checks quality.\n2. **Content Publishing**: Research agent gathers info → writer agent drafts → editor agent polishes → fact-checker agent verifies.\n3. **Data Processing**: Ingestion agent loads data → cleaning agent fixes issues → analysis agent generates insights → reporting agent creates visuals.",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Agentic workflows are just chains'** — Chains are linear. Agentic workflows can branch, loop, and dynamically route based on agent decisions.\n2. **'You need a framework'** — While LangGraph and Prefect help, you can build agentic workflows with just Python and LLM APIs.\n3. **'Every step should be an agent'** — Use agents only where intelligence is needed. Deterministic steps should stay as regular code.",
      },
      {
        title: "Further Reading",
        content: "- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)\n- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)\n- [Prefect Workflow Orchestration](https://www.prefect.io/)\n- [Temporal for AI Workflows](https://temporal.io/)",
      },
    ],
  },
  "agent-ops": {
    title: "Agent Ops (AI Agent Operations)",
    stage: 8,
    difficulty: "advanced",
    sections: [
      {
        title: "Definition",
        content: "Agent Ops encompasses the practices, tools, and infrastructure for deploying, monitoring, and maintaining AI agents in production. It extends DevOps and MLOps to address the unique challenges of agent systems: non-deterministic behavior, tool use failures, cost management, safety monitoring, and continuous evaluation. Think of it as the 'operational backbone' that keeps agents running reliably.",
      },
      {
        title: "Why It Matters",
        content: "Building an agent demo is easy; running one in production is hard. Agents fail in unexpected ways — tools timeout, LLMs hallucinate, costs spiral, and safety issues emerge. Agent Ops provides the observability, alerting, and management tools to catch these issues before users do. Without Agent Ops, you're flying blind in production.",
      },
      {
        title: "Mental Model",
        content: "Agent Ops is to AI agents what SRE (Site Reliability Engineering) is to web services. SRE keeps websites up; Agent Ops keeps agents reliable. Both involve monitoring, alerting, incident response, and continuous improvement.",
      },
      {
        title: "Key Components",
        content: "1. **Tracing**: Log every agent decision, tool call, and LLM interaction for debugging.\n2. **Evaluation**: Continuously test agent performance against known-good test cases.\n3. **Cost Tracking**: Monitor token usage, API calls, and compute costs per task.\n4. **Safety Monitoring**: Detect harmful outputs, prompt injections, and policy violations.\n5. **Versioning**: Track prompt versions, tool configurations, and model changes.",
      },
      {
        title: "Tools",
        content: "1. **LangSmith**: Tracing, evaluation, and monitoring for LangChain/LangGraph agents.\n2. **Arize Phoenix**: Open-source observability for LLM applications.\n3. **Braintrust**: Evaluation and monitoring platform for AI products.\n4. **Helicone**: LLM request logging and analytics.\n5. **Weights & Biases**: Experiment tracking and model monitoring.",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Agent Ops is just logging'** — Logging is one part. Agent Ops also includes evaluation, cost management, safety, and version control.\n2. **'It's only for large scale'** — Even a single-agent prototype benefits from tracing and cost tracking.\n3. **'Observability tools are enough'** — You also need evaluation pipelines, safety checks, and cost alerts.",
      },
      {
        title: "Further Reading",
        content: "- [LangSmith Documentation](https://docs.smith.langchain.com/)\n- [Arize Phoenix](https://phoenix.arize.com/)\n- [Agent Observability Best Practices](https://www.langchain.com/blog/agent-observability)\n- [Monitoring AI Agents in Production](https://www.anthropic.com/engineering/monitoring-agents)",
      },
    ],
  },
  "structured-output": {
    title: "Structured Output",
    stage: 2,
    difficulty: "beginner",
    sections: [
      {
        title: "Definition",
        content: "Structured Output is the ability of LLMs to generate responses in a specific, predefined format — typically JSON, Pydantic models, or typed objects — rather than free-form text. Instead of parsing natural language, you get data that your code can directly use. This is essential for building reliable agent systems where outputs feed into other tools or processes.",
      },
      {
        title: "Why It Matters",
        content: "Free-form text is great for humans but terrible for code. When an agent needs to pass data to a tool, store results in a database, or make decisions based on LLM output, it needs structured data. Structured Output eliminates the fragile parsing step — instead of hoping the LLM outputs valid JSON, you enforce it. This makes agent systems dramatically more reliable.",
      },
      {
        title: "Mental Model",
        content: "Free-form output is like asking someone for directions and getting a story. Structured output is like asking for directions and getting a GPS route — specific, parseable, actionable. Both convey the same information, but one is machine-readable.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Data Extraction**: Extract dates, amounts, names from unstructured text into typed objects.\n2. **Tool Calling**: Generate validated function arguments in JSON format.\n3. **Decision Making**: Output structured decisions (action, reason, confidence) for agent logic.\n4. **API Responses**: Generate API-compatible response objects directly.",
      },
      {
        title: "Minimal Example",
        content: "```python\nfrom pydantic import BaseModel\nimport openai\n\nclient = openai.OpenAI()\n\n# Define expected output structure\nclass MovieReview(BaseModel):\n    title: str\n    rating: float  # 1-10\n    summary: str\n    pros: list[str]\n    cons: list[str]\n\n# Use structured output\nresponse = client.beta.chat.completions.parse(\n    model=\"gpt-4o\",\n    messages=[{\"role\": \"user\", \"content\": \"Review the movie Inception\"}],\n    response_format=MovieReview\n)\n\nreview = response.choices[0].message.parsed\nprint(f\"{review.title}: {review.rating}/10\")\nprint(f\"Pros: {', '.join(review.pros)}\")\n```",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Structured output limits creativity'** — It constrains format, not content. The LLM still generates creative content within the structure.\n2. **'JSON mode is enough'** — JSON mode ensures valid JSON but not valid schema. Use Pydantic or JSON Schema for validation.\n3. **'It's only for simple outputs'** — Nested objects, arrays, and complex schemas are all supported.",
      },
      {
        title: "Further Reading",
        content: "- [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)\n- [Instructor Library](https://github.com/jxnl/instructor)\n- [Anthropic Tool Use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)\n- [Pydantic AI](https://github.com/pydantic/pydantic-ai)",
      },
    ],
  },
  "prompt-caching": {
    title: "Prompt Caching",
    stage: 7,
    difficulty: "intermediate",
    sections: [
      {
        title: "Definition",
        content: "Prompt Caching is a technique that stores and reuses the results of processing repeated prompt prefixes. When multiple requests share the same system prompt, tool definitions, or context, the LLM provider caches the processed version and reuses it for subsequent requests — reducing latency by up to 80% and cost by up to 90% for the cached portion.",
      },
      {
        title: "Why It Matters",
        content: "Agent systems make many LLM calls with similar context (system prompts, tool definitions, conversation history). Without caching, every call reprocesses the entire prompt. With caching, the shared prefix is processed once and reused. For agents with long system prompts or large tool definitions, this can reduce costs from dollars to cents per session.",
      },
      {
        title: "Mental Model",
        content: "Prompt caching is like a restaurant keeping frequently used sauces pre-made. Instead of making the same base sauce from scratch for every dish, they prepare it once and use it across orders. Similarly, the LLM processes the common prompt prefix once and reuses it across calls.",
      },
      {
        title: "Typical Use Cases",
        content: "1. **Agent Loops**: Same system prompt and tools used across multiple iterations.\n2. **RAG Applications**: Large retrieved context shared across follow-up questions.\n3. **Multi-turn Conversations**: Earlier messages cached for subsequent turns.\n4. **Batch Processing**: Same instructions applied to many different inputs.",
      },
      {
        title: "Common Misunderstandings",
        content: "1. **'Caching is automatic everywhere'** — Not all providers support it. Check your provider's caching documentation.\n2. **'Cached responses are identical'** — Caching is for prompt processing, not generation. Each response is still unique.\n3. **'It only helps with cost'** — Caching also significantly reduces latency, sometimes by 80%+.",
      },
      {
        title: "Further Reading",
        content: "- [Anthropic Prompt Caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)\n- [OpenAI Prompt Caching](https://platform.openai.com/docs/guides/prompt-caching)\n- [Reducing LLM Costs with Caching](https://www.anthropic.com/engineering/prompt-caching)",
      },
    ],
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = conceptData[slug];
  return {
    title: concept?.title ?? "Concept",
    description: concept
      ? `Learn about ${concept.title} in AI Agent development`
      : "AI Agent concept",
  };
}

export async function generateStaticParams() {
  return Object.keys(conceptData).map((slug) => ({ slug }));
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

  const difficultyColor: Record<string, string> = {
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-blue-100 text-blue-700",
    advanced: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <a href="/concepts" className="text-sm text-primary-600 hover:underline">
        ← Back to Concepts
      </a>

      <div className="mt-4 flex items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            difficultyColor[concept.difficulty] ?? "bg-gray-100 text-gray-700"
          }`}
        >
          {concept.difficulty}
        </span>
        <span className="text-sm text-gray-500">Stage {concept.stage}</span>
      </div>

      <h1 className="mt-4 text-3xl font-bold">{concept.title}</h1>

      <div className="mt-8 space-y-8">
        {concept.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              {section.title}
            </h2>
            <div className="prose text-gray-700 leading-relaxed">
              {section.title === "Minimal Example" ? (
                <div className="mt-4 rounded-lg bg-gray-900 p-4 overflow-x-auto">
                  <pre className="text-sm text-gray-100">
                    <code>{section.content.replace(/```python\n?/g, "").replace(/```/g, "")}</code>
                  </pre>
                </div>
              ) : section.title === "Further Reading" ? (
                <ul className="space-y-2">
                  {section.content
                    .split("\n")
                    .filter((line) => line.startsWith("- "))
                    .map((line, i) => {
                      const match = line.match(/\[(.+?)\]\((.+?)\)/);
                      if (match) {
                        return (
                          <li key={i}>
                            <a
                              href={match[2]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary-600 hover:underline"
                            >
                              {match[1]}
                            </a>
                          </li>
                        );
                      }
                      return <li key={i}>{line.replace(/^- /, "")}</li>;
                    })}
                </ul>
              ) : section.title === "Typical Use Cases" ? (
                <div className="space-y-3">
                  {section.content.split(/\d+\.\s\*\*/).filter(Boolean).map((item, i) => {
                    const [title, ...rest] = item.split("**:");
                    return (
                      <div key={i} className="flex gap-2">
                        <span className="font-semibold text-primary-600 min-w-[1.5rem]">
                          {i + 1}.
                        </span>
                        <div>
                          <strong>{title.replace(/\*\*/g, "")}</strong>
                          {rest.length > 0 && <span>{rest.join(":")}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : section.title === "Common Misunderstandings" ? (
                <div className="space-y-3">
                  {section.content.split(/\d+\.\s\*\*/).filter(Boolean).map((item, i) => {
                    const parts = item.split("**");
                    return (
                      <div
                        key={i}
                        className="rounded-lg border border-amber-200 bg-amber-50 p-3"
                      >
                        <span className="font-semibold text-amber-800">
                          ⚠️ {parts[1]?.replace(/[:\s]+$/, "")}
                        </span>
                        <p className="mt-1 text-sm text-amber-700">
                          {parts[2]?.replace(/^[\s:—-]+/, "")}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                section.content.split("\n").map((paragraph, i) => (
                  <p key={i} className="mb-3">
                    {paragraph
                      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                      .split(/(<strong>.*?<\/strong>)/)
                      .map((part, j) =>
                        part.startsWith("<strong>") ? (
                          <strong key={j}>{part.replace(/<\/?strong>/g, "")}</strong>
                        ) : (
                          part
                        )
                      )}
                  </p>
                ))
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Navigation */}
      <div className="mt-12 flex justify-between border-t border-gray-200 pt-6">
        <a href="/concepts" className="text-primary-600 hover:underline">
          ← All Concepts
        </a>
        <a href="/practice" className="text-primary-600 hover:underline">
          Try Practice →
        </a>
      </div>
    </div>
  );
}
