import type { Metadata } from "next";

const practiceData: Record<string, { title: string; goals: string[]; code: string }> = {
  chatbot: {
    title: "Minimal LLM Chatbot",
    goals: [
      "Understand LLM message structure",
      "Learn how to call an LLM API",
      "Build a simple conversation loop",
    ],
    code: `# practice_1_chatbot.py
# Minimal LLM Chatbot using OpenAI API

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def chat(message: str) -> str:
    """Send a message and get a response."""
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": message},
        ],
    )
    return response.choices[0].message.content

def main():
    print("🤖 Minimal Chatbot (type 'quit' to exit)")
    while True:
        user_input = input("\\nYou: ")
        if user_input.lower() == "quit":
            break
        response = chat(user_input)
        print(f"\\nBot: {response}")

if __name__ == "__main__":
    main()`,
  },
  "tool-agent": {
    title: "Tool-using Agent",
    goals: [
      "Define tool functions for the LLM",
      "Understand function calling flow",
      "Parse and handle tool results",
    ],
    code: `# practice_2_tool_agent.py
# Tool-using Agent with OpenAI Function Calling

import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Define tools
def get_weather(city: str) -> str:
    """Get current weather for a city."""
    # Mock implementation
    return json.dumps({"city": city, "temp": "22°C", "condition": "Sunny"})

def calculate(expression: str) -> str:
    """Evaluate a math expression."""
    try:
        result = eval(expression)  # Caution: only for demo
        return json.dumps({"expression": expression, "result": result})
    except Exception as e:
        return json.dumps({"error": str(e)})

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "Get current weather for a city",
            "parameters": {
                "type": "object",
                "properties": {"city": {"type": "string"}},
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
                "properties": {"expression": {"type": "string"}},
                "required": ["expression"],
            },
        },
    },
]

TOOL_MAP = {"get_weather": get_weather, "calculate": calculate}

def agent(user_message: str) -> str:
    """Run the agent with tool use."""
    messages = [
        {"role": "system", "content": "You are a helpful assistant with access to tools."},
        {"role": "user", "content": user_message},
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini", messages=messages, tools=TOOLS
    )

    msg = response.choices[0].message

    # If the model wants to call a tool
    if msg.tool_calls:
        for tool_call in msg.tool_calls:
            fn_name = tool_call.function.name
            fn_args = json.loads(tool_call.function.arguments)
            print(f"\\n🔧 Calling tool: {fn_name}({fn_args})")

            result = TOOL_MAP[fn_name](**fn_args)
            messages.append(msg)
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result,
            })

        # Get final response
        response = client.chat.completions.create(
            model="gpt-4o-mini", messages=messages
        )
        return response.choices[0].message.content

    return msg.content

if __name__ == "__main__":
    print(agent("What's the weather in Tokyo?"))`,
  },
  "react-agent": {
    title: "ReAct Agent",
    goals: [
      "Implement the Thought/Action/Observation pattern",
      "Build multi-step reasoning",
      "Log agent traces",
    ],
    code: `# practice_3_react_agent.py
# Simplified ReAct Agent

import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def search(query: str) -> str:
    """Mock search tool."""
    knowledge = {
        "python": "Python is a high-level programming language created by Guido van Rossum in 1991.",
        "ai agent": "An AI Agent is an autonomous system that perceives, decides, and acts.",
    }
    for key, val in knowledge.items():
        if key in query.lower():
            return val
    return "No results found."

def calculate(expr: str) -> str:
    """Simple calculator."""
    try:
        return str(eval(expr))
    except Exception as e:
        return f"Error: {e}"

TOOLS = {"search": search, "calculate": calculate}

def react_agent(question: str, max_steps: int = 5) -> str:
    """Run a ReAct loop."""
    prompt = f"""Answer the question using these tools:
- search(query): Search for information
- calculate(expr): Calculate math expressions

Format each step as:
Thought: <your reasoning>
Action: <tool_name>(<args>)

After getting an observation, continue with another Thought.
When you have the final answer, respond with:
Final Answer: <your answer>

Question: {question}"""

    messages = [{"role": "user", "content": prompt}]

    for step in range(max_steps):
        print(f"\\n--- Step {step + 1} ---")
        response = client.chat.completions.create(
            model="gpt-4o-mini", messages=messages
        )
        output = response.choices[0].message.content
        print(output)

        if "Final Answer:" in output:
            return output.split("Final Answer:")[-1].strip()

        # Parse action
        for line in output.split("\\n"):
            if line.startswith("Action:"):
                action = line.replace("Action:", "").strip()
                for tool_name, tool_fn in TOOLS.items():
                    if action.startswith(tool_name):
                        args = action[len(tool_name)+1:-1]
                        observation = tool_fn(args)
                        print(f"Observation: {observation}")
                        messages.append({"role": "assistant", "content": output})
                        messages.append({"role": "user", "content": f"Observation: {observation}"})
                        break

    return "Max steps reached"

if __name__ == "__main__":
    answer = react_agent("What is Python and what is 42 * 17?")
    print(f"\\n✅ Final: {answer}")`,
  },
  "rag-agent": {
    title: "RAG Agent",
    goals: [
      "Load and chunk documents",
      "Create embeddings and search",
      "Generate grounded answers",
    ],
    code: `# practice_4_rag_agent.py
# Simplified RAG Agent

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Simulated document store
DOCUMENTS = [
    "AI Agents are autonomous systems that can perceive, reason, and act.",
    "ReAct is a pattern where agents alternate between reasoning and acting.",
    "RAG combines retrieval with generation for grounded answers.",
    "Multi-agent systems use multiple specialized agents to solve complex tasks.",
    "Function calling allows LLMs to use external tools and APIs.",
]

def embed(text: str) -> list[float]:
    """Get embedding vector."""
    response = client.embeddings.create(
        model="text-embedding-3-small", input=text
    )
    return response.data[0].embedding

def cosine_similarity(a: list[float], b: list[float]) -> float:
    """Calculate cosine similarity."""
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = sum(x**2 for x in a) ** 0.5
    norm_b = sum(x**2 for x in b) ** 0.5
    return dot / (norm_a * norm_b) if norm_a and norm_b else 0

def search_docs(query: str, top_k: int = 3) -> list[str]:
    """Search documents by embedding similarity."""
    query_emb = embed(query)
    scored = []
    for doc in DOCUMENTS:
        doc_emb = embed(doc)
        score = cosine_similarity(query_emb, doc_emb)
        scored.append((score, doc))
    scored.sort(reverse=True)
    return [doc for _, doc in scored[:top_k]]

def rag_answer(question: str) -> str:
    """Answer a question using RAG."""
    # Retrieve relevant docs
    relevant = search_docs(question)
    context = "\\n".join(f"- {doc}" for doc in relevant)
    print(f"📚 Retrieved:\\n{context}\\n")

    # Generate answer
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Answer based on the provided context. If the context doesn't contain the answer, say so."},
            {"role": "user", "content": f"Context:\\n{context}\\n\\nQuestion: {question}"},
        ],
    )
    return response.choices[0].message.content

if __name__ == "__main__":
    answer = rag_answer("What is ReAct?")
    print(f"✅ Answer: {answer}")`,
  },
  "multi-agent": {
    title: "Multi-Agent Workflow",
    goals: [
      "Define agent roles and responsibilities",
      "Implement task decomposition",
      "Coordinate multiple agents",
    ],
    code: `# practice_5_multi_agent.py
# Multi-Agent Workflow: Researcher + Writer + Reviewer

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def researcher(topic: str) -> str:
    """Research agent gathers information."""
    print("🔍 Researcher: Gathering information...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a research assistant. Provide key facts and findings about the topic in bullet points."},
            {"role": "user", "content": f"Research this topic: {topic}"},
        ],
    )
    return response.choices[0].message.content

def writer(topic: str, research: str) -> str:
    """Writer agent creates content from research."""
    print("✍️ Writer: Creating draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a technical writer. Write a clear, well-structured article based on the research provided."},
            {"role": "user", "content": f"Topic: {topic}\\n\\nResearch:\\n{research}\\n\\nWrite a short article."},
        ],
    )
    return response.choices[0].message.content

def reviewer(article: str) -> str:
    """Reviewer agent provides feedback."""
    print("📋 Reviewer: Reviewing draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a content reviewer. Provide constructive feedback and suggest improvements."},
            {"role": "user", "content": f"Review this article:\\n\\n{article}"},
        ],
    )
    return response.choices[0].message.content

def workflow(topic: str) -> dict:
    """Run the multi-agent workflow."""
    print(f"\\n🚀 Starting workflow for: {topic}\\n")

    # Step 1: Research
    research = researcher(topic)
    print(f"Research complete.\\n")

    # Step 2: Write
    article = writer(topic, research)
    print(f"Draft complete.\\n")

    # Step 3: Review
    feedback = reviewer(article)
    print(f"Review complete.\\n")

    return {"research": research, "article": article, "feedback": feedback}

if __name__ == "__main__":
    result = workflow("The future of AI Agents")
    print("=" * 50)
    print("📄 FINAL ARTICLE:")
    print(result["article"])
    print("\\n📋 FEEDBACK:")
    print(result["feedback"])`,
  },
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
        ← Back to Practices
      </a>
      <h1 className="mt-4 text-3xl font-bold">{practice.title}</h1>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">🎯 Learning Goals</h2>
        <ul className="list-disc ml-6 space-y-1 text-gray-600">
          {practice.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">💻 Full Code</h2>
        <pre className="bg-gray-900 text-gray-100 rounded-xl p-6 overflow-x-auto text-sm leading-relaxed">
          <code>{practice.code}</code>
        </pre>
      </section>

      <section className="mt-8 rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-3">🚀 Run</h2>
        <p className="text-sm text-gray-600 mb-2">Set your API key and run:</p>
        <pre className="bg-gray-100 rounded-lg p-3 text-sm">
          <code>export OPENAI_API_KEY="your-key-here"\npython examples/{slug === "chatbot" ? "chatbot" : slug === "tool-agent" ? "tool-agent" : slug === "react-agent" ? "react-agent" : slug === "rag-agent" ? "rag-agent" : "multi-agent-workflow"}/main.py</code>
        </pre>
      </section>
    </div>
  );
}
