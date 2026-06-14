import type { Metadata } from "next";

interface PracticeSection {
  title: string;
  stage: number;
  difficulty: string;
  goals: string[];
  prerequisites: string[];
  fileStructure: string;
  setup: string[];
  code: string;
  runCommand: string;
  expectedOutput: string;
  commonErrors: { problem: string; solution: string }[];
  nextExtensions: string[];
}

const practiceData: Record<string, PracticeSection> = {
  chatbot: {
    title: "Minimal LLM Chatbot",
    stage: 1,
    difficulty: "beginner",
    goals: [
      "Understand LLM message structure (system, user, assistant roles)",
      "Learn how to call the OpenAI Chat Completions API",
      "Build a simple terminal-based conversation loop",
      "Manage environment variables for API keys",
    ],
    prerequisites: [
      "Python 3.10+ installed",
      "An OpenAI API key (https://platform.openai.com/api-keys)",
      "Basic Python knowledge (functions, loops, input())",
    ],
    fileStructure: `examples/
  chatbot/
    main.py          # Main chatbot script
    requirements.txt # Dependencies
    .env.example     # Environment variable template`,
    setup: [
      "cd examples/chatbot",
      "pip install openai python-dotenv",
      "cp .env.example .env",
      "Add your OPENAI_API_KEY to .env",
    ],
    code: `# examples/chatbot/main.py
# Minimal LLM Chatbot using OpenAI API

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def chat(message: str, history: list[dict] | None = None) -> tuple[str, list[dict]]:
    """Send a message and get a response, maintaining conversation history."""
    if history is None:
        history = [
            {"role": "system", "content": "You are a helpful assistant."}
        ]
    history.append({"role": "user", "content": message})

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=history,
    )
    assistant_msg = response.choices[0].message.content
    history.append({"role": "assistant", "content": assistant_msg})
    return assistant_msg, history

def main():
    print("Minimal Chatbot (type 'quit' to exit)")
    history: list[dict] | None = None
    while True:
        user_input = input("\\nYou: ")
        if user_input.lower() == "quit":
            break
        response, history = chat(user_input, history)
        print(f"\\nBot: {response}")

if __name__ == "__main__":
    main()`,
    runCommand: `export OPENAI_API_KEY="sk-..."
python examples/chatbot/main.py`,
    expectedOutput: `Minimal Chatbot (type 'quit' to exit)

You: What is an AI agent?

Bot: An AI agent is an autonomous system that can perceive its environment,
make decisions, and take actions to achieve specific goals. Unlike simple
chatbots, AI agents can use tools, maintain memory, and reason through
multi-step problems.

You: quit`,
    commonErrors: [
      {
        problem: "openai.AuthenticationError: Incorrect API key",
        solution: "Double-check your OPENAI_API_KEY in the .env file. Make sure there are no trailing spaces.",
      },
      {
        problem: "openai.RateLimitError: Rate limit exceeded",
        solution: "You've hit the API rate limit. Wait a minute and try again, or check your plan at platform.openai.com.",
      },
      {
        problem: "ModuleNotFoundError: No module named 'openai'",
        solution: "Run: pip install openai python-dotenv",
      },
    ],
    nextExtensions: [
      "Add streaming responses (use stream=True parameter)",
      "Save conversation history to a file",
      "Add a system prompt selector for different personas",
      "Build a web UI with Next.js or Streamlit",
    ],
  },
  "tool-agent": {
    title: "Tool-using Agent",
    stage: 2,
    difficulty: "beginner",
    goals: [
      "Define tool functions as JSON schemas for the LLM",
      "Understand the function calling request/response flow",
      "Parse tool call results back into the conversation",
      "Handle multiple tool calls in a single turn",
    ],
    prerequisites: [
      "Completed the Minimal LLM Chatbot (Stage 1)",
      "Understanding of JSON data structures",
      "Python 3.10+ with openai installed",
    ],
    fileStructure: `examples/
  tool-agent/
    main.py          # Agent with tool calling
    tools.py         # Tool definitions and implementations
    requirements.txt # Dependencies`,
    setup: [
      "cd examples/tool-agent",
      "pip install openai python-dotenv",
      "export OPENAI_API_KEY='sk-...'",
    ],
    code: `# examples/tool-agent/main.py
# Tool-using Agent with OpenAI Function Calling

import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# --- Tool Implementations ---

def get_weather(city: str) -> str:
    """Get current weather for a city (mock)."""
    weather_data = {
        "tokyo": {"temp": "22°C", "condition": "Sunny", "humidity": "45%"},
        "london": {"temp": "15°C", "condition": "Cloudy", "humidity": "72%"},
        "new york": {"temp": "28°C", "condition": "Partly Cloudy", "humidity": "55%"},
    }
    data = weather_data.get(city.lower(), {"temp": "Unknown", "condition": "Unknown", "humidity": "Unknown"})
    return json.dumps({"city": city, **data})

def calculate(expression: str) -> str:
    """Evaluate a math expression safely."""
    try:
        # Only allow safe math operations
        allowed = set("0123456789+-*/.() ")
        if not all(c in allowed for c in expression):
            return json.dumps({"error": "Invalid characters in expression"})
        result = eval(expression)
        return json.dumps({"expression": expression, "result": result})
    except Exception as e:
        return json.dumps({"error": str(e)})

# --- Tool Schema Definitions ---

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "Get current weather for a city",
            "parameters": {
                "type": "object",
                "properties": {
                    "city": {"type": "string", "description": "City name"},
                },
                "required": ["city"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "calculate",
            "description": "Evaluate a math expression",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {"type": "string", "description": "Math expression to evaluate"},
                },
                "required": ["expression"],
            },
        },
    },
]

TOOL_MAP = {"get_weather": get_weather, "calculate": calculate}

# --- Agent Loop ---

def agent(user_message: str) -> str:
    """Run the agent with tool use."""
    messages = [
        {"role": "system", "content": "You are a helpful assistant with access to tools. Use them when appropriate."},
        {"role": "user", "content": user_message},
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini", messages=messages, tools=TOOLS
    )
    msg = response.choices[0].message

    # If the model wants to call tools
    if msg.tool_calls:
        messages.append(msg)
        for tool_call in msg.tool_calls:
            fn_name = tool_call.function.name
            fn_args = json.loads(tool_call.function.arguments)
            print(f"  Calling tool: {fn_name}({fn_args})")

            result = TOOL_MAP[fn_name](**fn_args)
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result,
            })

        # Get final response after tool results
        response = client.chat.completions.create(
            model="gpt-4o-mini", messages=messages
        )
        return response.choices[0].message.content

    return msg.content

if __name__ == "__main__":
    print(agent("What's the weather in Tokyo and what is 42 * 17?"))`,
    runCommand: `export OPENAI_API_KEY="sk-..."
python examples/tool-agent/main.py`,
    expectedOutput: `  Calling tool: get_weather({"city": "Tokyo"})
  Calling tool: calculate({"expression": "42 * 17"})

Here's what I found:

**Weather in Tokyo:** 22°C, Sunny, with 45% humidity.

**Calculation:** 42 * 17 = **714**`,
    commonErrors: [
      {
        problem: "json.JSONDecodeError when parsing tool arguments",
        solution: "The LLM sometimes returns malformed JSON. Add try/except around json.loads() and retry.",
      },
      {
        problem: "Model doesn't call any tools",
        solution: "Make sure tool descriptions are clear. The model decides when to use tools based on the description.",
      },
      {
        problem: "TypeError: missing required argument",
        solution: "Check that your tool function signature matches the 'required' fields in the JSON schema.",
      },
    ],
    nextExtensions: [
      "Add a web search tool using an API like SerpAPI or Tavily",
      "Implement tool call retry logic for failed calls",
      "Add a file read/write tool for local operations",
      "Support parallel tool calls in a single turn",
    ],
  },
  "react-agent": {
    title: "ReAct Agent",
    stage: 3,
    difficulty: "intermediate",
    goals: [
      "Implement the Thought/Action/Observation loop pattern",
      "Build multi-step reasoning with tool dispatch",
      "Parse structured agent output to extract actions",
      "Log agent traces for debugging and analysis",
    ],
    prerequisites: [
      "Completed the Tool-using Agent (Stage 2)",
      "Understanding of prompt engineering basics",
      "Familiarity with string parsing in Python",
    ],
    fileStructure: `examples/
  react-agent/
    main.py          # ReAct agent implementation
    tools.py         # Search and calculator tools
    trace.py         # Trace logging utility
    requirements.txt # Dependencies`,
    setup: [
      "cd examples/react-agent",
      "pip install openai python-dotenv",
      "export OPENAI_API_KEY='sk-...'",
    ],
    code: `# examples/react-agent/main.py
# Simplified ReAct Agent with Thought/Action/Observation loop

import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# --- Tools ---

def search(query: str) -> str:
    """Mock search tool with a small knowledge base."""
    knowledge = {
        "python": "Python is a high-level programming language created by Guido van Rossum in 1991. It emphasizes code readability.",
        "ai agent": "An AI Agent is an autonomous system that perceives its environment, reasons about tasks, and takes actions to achieve goals.",
        "react": "ReAct (Reasoning + Acting) is a prompting pattern where LLMs alternate between reasoning steps and tool-use actions.",
    }
    results = []
    for key, val in knowledge.items():
        if key in query.lower():
            results.append(val)
    return "\\n".join(results) if results else "No results found for: " + query

def calculate(expr: str) -> str:
    """Simple calculator."""
    try:
        allowed = set("0123456789+-*/.() ")
        if not all(c in allowed for c in expr):
            return "Error: invalid expression"
        return str(eval(expr))
    except Exception as e:
        return f"Error: {e}"

TOOLS = {"search": search, "calculate": calculate}

# --- ReAct Agent ---

REACT_PROMPT = """You are a ReAct agent. Answer the question using these tools:
- search(query): Search for information
- calculate(expr): Calculate math expressions

Format EACH step exactly as:
Thought: <your reasoning about what to do next>
Action: <tool_name>(<args>)

After receiving an Observation, continue with another Thought.
When you have enough information, respond with:
Final Answer: <your complete answer>

Question: {question}"""

def react_agent(question: str, max_steps: int = 5) -> str:
    """Run a ReAct loop with Thought/Action/Observation pattern."""
    prompt = REACT_PROMPT.format(question=question)
    messages = [{"role": "user", "content": prompt}]
    trace = []

    for step in range(max_steps):
        print(f"\\n--- Step {step + 1} ---")
        response = client.chat.completions.create(
            model="gpt-4o-mini", messages=messages, temperature=0
        )
        output = response.choices[0].message.content
        print(output)
        trace.append({"step": step + 1, "output": output})

        # Check for final answer
        if "Final Answer:" in output:
            final = output.split("Final Answer:")[-1].strip()
            print(f"\\nTrace: {json.dumps(trace, indent=2)}")
            return final

        # Parse and execute action
        for line in output.split("\\n"):
            if line.startswith("Action:"):
                action_str = line.replace("Action:", "").strip()
                for tool_name, tool_fn in TOOLS.items():
                    if action_str.startswith(tool_name):
                        # Extract arguments between parentheses
                        args = action_str[len(tool_name)+1:-1].strip('"').strip("'")
                        observation = tool_fn(args)
                        print(f"Observation: {observation}")

                        messages.append({"role": "assistant", "content": output})
                        messages.append({"role": "user", "content": f"Observation: {observation}"})
                        break

    return "Max steps reached without a final answer."

if __name__ == "__main__":
    answer = react_agent("What is Python and what is 42 * 17?")
    print(f"\\nFinal: {answer}")`,
    runCommand: `export OPENAI_API_KEY="sk-..."
python examples/react-agent/main.py`,
    expectedOutput: `--- Step 1 ---
Thought: I need to find information about Python and calculate 42 * 17. Let me start by searching for Python.
Action: search("python")
Observation: Python is a high-level programming language created by Guido van Rossum in 1991...

--- Step 2 ---
Thought: Now let me calculate 42 * 17.
Action: calculate("42 * 17")
Observation: 714

--- Step 3 ---
Thought: I have both pieces of information. Let me provide the final answer.
Final Answer: Python is a high-level programming language created by Guido van Rossum in 1991. 42 * 17 = 714.

Final: Python is a high-level programming language created by Guido van Rossum in 1991. 42 * 17 = 714.`,
    commonErrors: [
      {
        problem: "Agent loops without reaching Final Answer",
        solution: "Increase max_steps or add a clearer instruction in the prompt to wrap up when enough info is gathered.",
      },
      {
        problem: "Action parsing fails (no tool called)",
        solution: "The model may use slightly different formatting. Add flexible parsing with regex or multiple format checks.",
      },
      {
        problem: "Agent hallucinates tool results",
        solution: "Ensure the prompt clearly states that the agent must wait for Observation results, not guess them.",
      },
    ],
    nextExtensions: [
      "Add a real web search tool (Tavily, SerpAPI)",
      "Implement max token limits per step",
      "Add a 'reflection' step where the agent evaluates its progress",
      "Save traces to a file for post-analysis",
    ],
  },
  "rag-agent": {
    title: "RAG Agent",
    stage: 5,
    difficulty: "intermediate",
    goals: [
      "Load and chunk documents for retrieval",
      "Create embeddings using OpenAI's embedding API",
      "Perform cosine similarity search over embeddings",
      "Generate grounded answers from retrieved context",
    ],
    prerequisites: [
      "Completed the ReAct Agent (Stage 3)",
      "Understanding of vector embeddings (conceptual)",
      "OpenAI API key with embedding model access",
    ],
    fileStructure: `examples/
  rag-agent/
    main.py          # RAG agent implementation
    documents/       # Sample documents to index
    requirements.txt # Dependencies`,
    setup: [
      "cd examples/rag-agent",
      "pip install openai python-dotenv numpy",
      "export OPENAI_API_KEY='sk-...'",
    ],
    code: `# examples/rag-agent/main.py
# Simplified RAG Agent: Retrieval-Augmented Generation

import os
import numpy as np
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# --- Document Store (in production, use a vector DB like Pinecone/Chroma) ---

DOCUMENTS = [
    "AI Agents are autonomous systems that can perceive their environment, reason about tasks, and take actions to achieve goals.",
    "ReAct (Reasoning + Acting) is a prompting pattern where LLMs alternate between reasoning steps and tool-use actions.",
    "RAG (Retrieval-Augmented Generation) combines document retrieval with LLM generation for grounded, factual answers.",
    "Multi-agent systems use multiple specialized agents that communicate and collaborate to solve complex tasks.",
    "Function calling allows LLMs to invoke external tools and APIs by outputting structured JSON arguments.",
    "Vector embeddings convert text into numerical representations that capture semantic meaning for similarity search.",
    "Prompt engineering is the practice of designing input prompts to elicit desired behaviors from language models.",
    "Chain of Thought prompting encourages LLMs to show their reasoning process step by step before giving an answer.",
]

# --- Embedding and Search ---

def embed(text: str) -> list[float]:
    """Get embedding vector from OpenAI."""
    response = client.embeddings.create(
        model="text-embedding-3-small", input=text
    )
    return response.data[0].embedding

def cosine_similarity(a: list[float], b: list[float]) -> float:
    """Calculate cosine similarity between two vectors."""
    a, b = np.array(a), np.array(b)
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

def search_docs(query: str, top_k: int = 3) -> list[tuple[str, float]]:
    """Search documents by embedding similarity. Returns (doc, score) pairs."""
    query_emb = embed(query)
    scored = []
    for doc in DOCUMENTS:
        doc_emb = embed(doc)
        score = cosine_similarity(query_emb, doc_emb)
        scored.append((doc, score))
    scored.sort(key=lambda x: x[1], reverse=True)
    return scored[:top_k]

# --- RAG Pipeline ---

def rag_answer(question: str) -> str:
    """Answer a question using Retrieval-Augmented Generation."""
    # Step 1: Retrieve relevant documents
    results = search_docs(question)
    print("Retrieved documents:")
    for doc, score in results:
        print(f"  [{score:.3f}] {doc[:80]}...")

    # Step 2: Build context from retrieved docs
    context = "\\n".join(f"- {doc}" for doc, _ in results)

    # Step 3: Generate answer grounded in context
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "Answer the question based ONLY on the provided context. If the context doesn't contain the answer, say 'I don't have enough information to answer that.'",
            },
            {
                "role": "user",
                "content": f"Context:\\n{context}\\n\\nQuestion: {question}",
            },
        ],
    )
    return response.choices[0].message.content

if __name__ == "__main__":
    questions = [
        "What is ReAct?",
        "How do vector embeddings work?",
        "What is the capital of France?",  # Should say "don't have enough info"
    ]
    for q in questions:
        print(f"\\nQ: {q}")
        answer = rag_answer(q)
        print(f"A: {answer}")`,
    runCommand: `export OPENAI_API_KEY="sk-..."
python examples/rag-agent/main.py`,
    expectedOutput: `Q: What is ReAct?
Retrieved documents:
  [0.912] ReAct (Reasoning + Acting) is a prompting pattern...
  [0.834] Chain of Thought prompting encourages LLMs...
  [0.801] Prompt engineering is the practice of designing...
A: ReAct (Reasoning + Acting) is a prompting pattern where LLMs alternate
between reasoning steps and tool-use actions.

Q: How do vector embeddings work?
Retrieved documents:
  [0.923] Vector embeddings convert text into numerical representations...
  [0.856] RAG (Retrieval-Augmented Generation) combines document retrieval...
  [0.812] AI Agents are autonomous systems...
A: Vector embeddings convert text into numerical representations that capture
semantic meaning for similarity search.

Q: What is the capital of France?
A: I don't have enough information to answer that.`,
    commonErrors: [
      {
        problem: "embed() returns empty or errors",
        solution: "Make sure your API key has access to the text-embedding-3-small model. Some free-tier keys do not.",
      },
      {
        problem: "Low similarity scores for all documents",
        solution: "Your query may not match any document well. Add more diverse documents or try a different embedding model.",
      },
      {
        problem: "Answer includes information not in the context",
        solution: "Strengthen the system prompt: 'ONLY use information from the provided context. Do NOT use prior knowledge.'",
      },
    ],
    nextExtensions: [
      "Use a real vector database (Chroma, Pinecone, Weaviate)",
      "Add document loading from PDF, Markdown, or web pages",
      "Implement chunking strategies (sentence, paragraph, semantic)",
      "Add citation tracking (which document each claim comes from)",
    ],
  },
  "multi-agent": {
    title: "Multi-Agent Workflow",
    stage: 6,
    difficulty: "advanced",
    goals: [
      "Define distinct agent roles with specialized system prompts",
      "Implement sequential task decomposition across agents",
      "Coordinate agent outputs as inputs to downstream agents",
      "Build a complete research-write-review pipeline",
    ],
    prerequisites: [
      "Completed the RAG Agent (Stage 5)",
      "Understanding of prompt engineering and system prompts",
      "Comfortable with Python functions and data flow",
    ],
    fileStructure: `examples/
  multi-agent/
    main.py            # Multi-agent workflow orchestrator
    agents/
      researcher.py    # Research agent
      writer.py        # Writer agent
      reviewer.py      # Reviewer agent
    requirements.txt   # Dependencies`,
    setup: [
      "cd examples/multi-agent",
      "pip install openai python-dotenv",
      "export OPENAI_API_KEY='sk-...'",
    ],
    code: `# examples/multi-agent/main.py
# Multi-Agent Workflow: Researcher + Writer + Reviewer

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# --- Agent Definitions ---

def researcher(topic: str) -> str:
    """Research agent: gathers key facts and findings."""
    print("Researcher: Gathering information...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a research assistant. Your job is to gather key facts, "
                    "statistics, and findings about the given topic. Output structured "
                    "bullet points with clear, factual information. Include sources "
                    "or indicate when information needs verification."
                ),
            },
            {"role": "user", "content": f"Research this topic thoroughly: {topic}"},
        ],
    )
    research = response.choices[0].message.content
    print(f"Research complete ({len(research)} chars).\\n")
    return research

def writer(topic: str, research: str) -> str:
    """Writer agent: creates a well-structured article from research."""
    print("Writer: Creating draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a technical writer. Write a clear, well-structured, "
                    "and engaging article based on the research provided. Use headings, "
                    "short paragraphs, and concrete examples. The article should be "
                    "accessible to a general technical audience."
                ),
            },
            {
                "role": "user",
                "content": (
                    f"Topic: {topic}\\n\\n"
                    f"Research notes:\\n{research}\\n\\n"
                    "Write a complete short article (300-500 words) with a title, "
                    "introduction, key sections, and conclusion."
                ),
            },
        ],
    )
    article = response.choices[0].message.content
    print(f"Draft complete ({len(article)} chars).\\n")
    return article

def reviewer(article: str) -> dict[str, str]:
    """Reviewer agent: provides structured feedback on the article."""
    print("Reviewer: Reviewing draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a content reviewer. Evaluate the article for: "
                    "accuracy, clarity, structure, and completeness. "
                    "Provide a score (1-10) and specific improvement suggestions. "
                    "Format your response as:\\n"
                    "Score: X/10\\n"
                    "Strengths: ...\\n"
                    "Weaknesses: ...\\n"
                    "Suggestions: ..."
                ),
            },
            {"role": "user", "content": f"Review this article:\\n\\n{article}"},
        ],
    )
    feedback = response.choices[0].message.content
    print(f"Review complete.\\n")
    return {"feedback": feedback, "article": article}

# --- Workflow Orchestrator ---

def workflow(topic: str) -> dict:
    """Run the full multi-agent workflow: Research -> Write -> Review."""
    print(f"\\n{'='*50}")
    print(f"Starting workflow for: {topic}")
    print(f"{'='*50}\\n")

    # Step 1: Research
    research = researcher(topic)

    # Step 2: Write
    article = writer(topic, research)

    # Step 3: Review
    review = reviewer(article)

    return {
        "topic": topic,
        "research": research,
        "article": article,
        "review": review["feedback"],
    }

if __name__ == "__main__":
    result = workflow("The future of AI Agents in software development")

    print("=" * 50)
    print("FINAL ARTICLE:")
    print("=" * 50)
    print(result["article"])

    print("\\n" + "=" * 50)
    print("REVIEW FEEDBACK:")
    print("=" * 50)
    print(result["review"])`,
    runCommand: `export OPENAI_API_KEY="sk-..."
python examples/multi-agent/main.py`,
    expectedOutput: `==================================================
Starting workflow for: The future of AI Agents in software development
==================================================

Researcher: Gathering information...
Research complete (856 chars).

Writer: Creating draft...
Draft complete (1247 chars).

Reviewer: Reviewing draft...
Review complete.

==================================================
FINAL ARTICLE:
==================================================
# The Future of AI Agents in Software Development

AI agents are rapidly transforming how software is built, tested, and deployed...

==================================================
REVIEW FEEDBACK:
==================================================
Score: 8/10
Strengths: Clear structure, good use of examples...
Weaknesses: Could use more concrete case studies...
Suggestions: Add a section on current limitations...`,
    commonErrors: [
      {
        problem: "Agent outputs are too short or generic",
        solution: "Make system prompts more specific about expected output format, length, and level of detail.",
      },
      {
        problem: "Writer ignores the research notes",
        solution: "Explicitly reference the research in the user message: 'Base your article ONLY on the following research notes:'",
      },
      {
        problem: "Workflow takes too long or costs too much",
        solution: "Use gpt-4o-mini for all agents. Consider parallelizing research if you have multiple subtopics.",
      },
    ],
    nextExtensions: [
      "Add an editor agent that revises the article based on reviewer feedback",
      "Implement parallel research for multiple subtopics",
      "Add a fact-checker agent that verifies claims",
      "Build a state machine for more complex multi-agent workflows",
    ],
  },
};

const difficultyColor: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const practice = practiceData[slug];
  return { title: practice?.title ?? "Practice" };
}

export default async function PracticeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const practice = practiceData[slug];

  if (!practice) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-bold">Practice not found</h1>
        <p className="mt-4 text-gray-600">
          This practice module is coming soon.{" "}
          <a href="/practice" className="text-primary-600 underline">Back to practices</a>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <a href="/practice" className="text-sm text-primary-600 hover:underline">
        &larr; Back to Practices
      </a>

      <div className="mt-4 flex items-center gap-3">
        <h1 className="text-3xl font-bold">{practice.title}</h1>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColor[practice.difficulty]}`}>
          {practice.difficulty}
        </span>
        <span className="text-sm text-gray-400">Stage {practice.stage}</span>
      </div>

      {/* Learning Goals */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Learning Goals</h2>
        <ul className="list-disc ml-6 space-y-1 text-gray-600">
          {practice.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>

      {/* Prerequisites */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Prerequisites</h2>
        <ul className="list-disc ml-6 space-y-1 text-gray-600">
          {practice.prerequisites.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      {/* File Structure */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">File Structure</h2>
        <pre className="bg-gray-100 rounded-lg p-4 text-sm font-mono overflow-x-auto">
          {practice.fileStructure}
        </pre>
      </section>

      {/* Setup */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Setup</h2>
        <ol className="list-decimal ml-6 space-y-2">
          {practice.setup.map((s, i) => (
            <li key={i}>
              <code className="bg-gray-100 rounded px-2 py-0.5 text-sm">{s}</code>
            </li>
          ))}
        </ol>
      </section>

      {/* Full Code */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Full Code</h2>
        <pre className="bg-gray-900 text-gray-100 rounded-xl p-6 overflow-x-auto text-sm leading-relaxed">
          <code>{practice.code}</code>
        </pre>
      </section>

      {/* Run Command */}
      <section className="mt-8 rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-3">Run</h2>
        <p className="text-sm text-gray-600 mb-2">Set your API key and run:</p>
        <pre className="bg-gray-100 rounded-lg p-3 text-sm">
          <code>{practice.runCommand}</code>
        </pre>
      </section>

      {/* Expected Output */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Expected Output</h2>
        <pre className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-sm overflow-x-auto">
          {practice.expectedOutput}
        </pre>
      </section>

      {/* Common Errors */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Common Errors</h2>
        <div className="space-y-4">
          {practice.commonErrors.map((err, i) => (
            <div key={i} className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="font-medium text-red-800 text-sm">{err.problem}</p>
              <p className="mt-1 text-sm text-red-700">{err.solution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Extensions */}
      <section className="mt-8 rounded-xl border border-gray-200 p-6 bg-gray-50">
        <h2 className="text-xl font-semibold mb-3">Next Extensions</h2>
        <ul className="list-disc ml-6 space-y-1 text-gray-600">
          {practice.nextExtensions.map((ext) => (
            <li key={ext}>{ext}</li>
          ))}
        </ul>
      </section>

      {/* Navigation */}
      <div className="mt-12 flex justify-between">
        <a href="/practice" className="text-primary-600 hover:underline text-sm">
          &larr; All Practices
        </a>
      </div>
    </div>
  );
}
