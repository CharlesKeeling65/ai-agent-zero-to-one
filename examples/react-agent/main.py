"""
Practice 3: ReAct Agent

Learning Goals:
- Implement the Thought/Action/Observation pattern
- Build multi-step reasoning
- Log agent traces

Setup:
    export OPENAI_API_KEY="your-key-here"
    pip install openai
    python main.py
"""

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
        print(f"\n--- Step {step + 1} ---")
        response = client.chat.completions.create(
            model="gpt-4o-mini", messages=messages
        )
        output = response.choices[0].message.content
        print(output)

        if "Final Answer:" in output:
            return output.split("Final Answer:")[-1].strip()

        # Parse action
        for line in output.split("\n"):
            if line.startswith("Action:"):
                action = line.replace("Action:", "").strip()
                for tool_name, tool_fn in TOOLS.items():
                    if action.startswith(tool_name):
                        args = action[len(tool_name) + 1 : -1]
                        observation = tool_fn(args)
                        print(f"Observation: {observation}")
                        messages.append({"role": "assistant", "content": output})
                        messages.append(
                            {"role": "user", "content": f"Observation: {observation}"}
                        )
                        break

    return "Max steps reached"


if __name__ == "__main__":
    answer = react_agent("What is Python and what is 42 * 17?")
    print(f"\n✅ Final: {answer}")
