"use client";

import { useState } from "react";

interface Template {
  id: string;
  title: string;
  description: string;
  language: string;
  code: string;
}

const templates: Template[] = [
  {
    id: "minimal-chatbot",
    title: "Minimal Chatbot",
    description: "A simple chatbot using the OpenAI API with conversation history.",
    language: "python",
    code: `import openai
import os

client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def chat(message: str, history: list[dict] = None) -> str:
    """Send a message and get a response."""
    if history is None:
        history = []

    messages = [
        {"role": "system", "content": "You are a helpful assistant."},
        *history,
        {"role": "user", "content": message},
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        temperature=0.7,
    )

    return response.choices[0].message.content

# Example usage
if __name__ == "__main__":
    history = []
    while True:
        user_input = input("You: ")
        if user_input.lower() in ("quit", "exit"):
            break
        response = chat(user_input, history)
        print(f"Assistant: {response}")
        history.append({"role": "user", "content": user_input})
        history.append({"role": "assistant", "content": response})
`,
  },
  {
    id: "tool-using-agent",
    title: "Tool-using Agent",
    description: "An agent that can call tools like calculator and weather lookup.",
    language: "python",
    code: `import openai
import json
import os

client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Define tools
tools = [
    {
        "type": "function",
        "function": {
            "name": "calculator",
            "description": "Evaluate a mathematical expression",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {
                        "type": "string",
                        "description": "The math expression to evaluate, e.g. '2 + 2'",
                    }
                },
                "required": ["expression"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "Get the current weather for a location",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "City name, e.g. 'San Francisco'",
                    }
                },
                "required": ["location"],
            },
        },
    },
]

def calculator(expression: str) -> str:
    """Evaluate a math expression safely."""
    try:
        result = eval(expression, {"__builtins__": {}}, {})
        return str(result)
    except Exception as e:
        return f"Error: {e}"

def get_weather(location: str) -> str:
    """Mock weather lookup."""
    return f"The weather in {location} is sunny, 72°F"

# Tool dispatcher
tool_functions = {
    "calculator": calculator,
    "get_weather": get_weather,
}

def run_agent(message: str) -> str:
    """Run the agent with tool calling."""
    messages = [
        {"role": "system", "content": "You are a helpful assistant with access to tools."},
        {"role": "user", "content": message},
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        tools=tools,
        tool_choice="auto",
    )

    msg = response.choices[0].message

    # Handle tool calls
    if msg.tool_calls:
        messages.append(msg)
        for tool_call in msg.tool_calls:
            fn_name = tool_call.function.name
            fn_args = json.loads(tool_call.function.arguments)
            result = tool_functions[fn_name](**fn_args)
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result,
            })

        # Get final response
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
        )
        return response.choices[0].message.content

    return msg.content

# Example
if __name__ == "__main__":
    print(run_agent("What is 42 * 17?"))
    print(run_agent("What's the weather in Tokyo?"))
`,
  },
  {
    id: "rag-agent",
    title: "RAG Agent",
    description: "A Retrieval-Augmented Generation agent that searches documents before answering.",
    language: "python",
    code: `import openai
import os
from typing import Optional

client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Simulated knowledge base
KNOWLEDGE_BASE = [
    "AI Agents are autonomous systems that can perceive, reason, and act.",
    "The ReAct pattern combines reasoning and acting in an iterative loop.",
    "RAG enhances LLM responses by retrieving relevant documents first.",
    "Function calling allows LLMs to output structured tool invocations.",
    "Multi-agent systems use specialized agents working together.",
    "Memory in agents includes short-term (conversation) and long-term (persistent) storage.",
    "Guardrails are safety constraints that limit agent behavior.",
    "MCP (Model Context Protocol) standardizes agent-tool communication.",
]

def simple_search(query: str, top_k: int = 3) -> list[str]:
    """Simple keyword-based search (replace with embeddings in production)."""
    query_lower = query.lower()
    scored = []
    for doc in KNOWLEDGE_BASE:
        score = sum(1 for word in query_lower.split() if word in doc.lower())
        if score > 0:
            scored.append((score, doc))
    scored.sort(reverse=True, key=lambda x: x[0])
    return [doc for _, doc in scored[:top_k]]

def rag_answer(question: str) -> str:
    """Answer a question using RAG."""
    # Step 1: Retrieve relevant documents
    relevant_docs = simple_search(question)
    context = "\\n".join(f"- {doc}" for doc in relevant_docs)

    # Step 2: Generate answer with context
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": f"""Answer the user's question based on the following context.
If the context doesn't contain relevant information, say so.

Context:
{context}""",
            },
            {"role": "user", "content": question},
        ],
        temperature=0.3,
    )

    return response.choices[0].message.content

# Example
if __name__ == "__main__":
    questions = [
        "What is the ReAct pattern?",
        "How does RAG work?",
        "What are guardrails in AI agents?",
    ]
    for q in questions:
        print(f"Q: {q}")
        print(f"A: {rag_answer(q)}")
        print()
`,
  },
];

export default function PlaygroundPage() {
  const [selected, setSelected] = useState<Template>(templates[0]);
  const [code, setCode] = useState(templates[0].code);
  const [copied, setCopied] = useState(false);

  const selectTemplate = (t: Template) => {
    setSelected(t);
    setCode(t.code);
    setCopied(false);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Playground</h1>
      <p className="text-gray-600 mb-8">
        Explore and edit example AI Agent code. Copy the code and run it locally.
      </p>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Template selector */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Templates</h2>
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => selectTemplate(t)}
              className={`w-full text-left rounded-xl border p-4 transition-all ${
                selected.id === t.id
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <h3 className="font-semibold text-sm">{t.title}</h3>
              <p className="mt-1 text-xs text-gray-500">{t.description}</p>
            </button>
          ))}

          <div className="rounded-xl border border-gray-200 p-4 mt-4">
            <h3 className="text-sm font-semibold mb-2">🏃 Run Locally</h3>
            <ol className="text-xs text-gray-600 space-y-1">
              <li>1. Copy the code</li>
              <li>2. Save as <code className="bg-gray-100 px-1 rounded">agent.py</code></li>
              <li>3. Set your API key: <code className="bg-gray-100 px-1 rounded">export OPENAI_API_KEY=sk-...</code></li>
              <li>4. Run: <code className="bg-gray-100 px-1 rounded">python agent.py</code></li>
            </ol>
          </div>
        </div>

        {/* Code editor */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between bg-gray-900 px-4 py-2">
              <span className="text-sm text-gray-400 font-mono">{selected.title}.py</span>
              <button
                onClick={copyCode}
                className="rounded-lg bg-gray-700 px-3 py-1 text-xs text-gray-300 hover:bg-gray-600 transition-colors"
              >
                {copied ? "✓ Copied!" : "Copy Code"}
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full min-h-[500px] bg-gray-950 text-gray-100 p-4 font-mono text-sm leading-relaxed resize-y focus:outline-none"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
