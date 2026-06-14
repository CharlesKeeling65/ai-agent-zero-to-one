"""
Practice 2: Tool-using Agent

Learning Goals:
- Define tool functions for the LLM
- Understand function calling flow
- Parse and handle tool results

Setup:
    export OPENAI_API_KEY="your-key-here"
    pip install openai
    python main.py
"""

import os
import json
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# Define tools
def get_weather(city: str) -> str:
    """Get current weather for a city."""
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
            print(f"\n🔧 Calling tool: {fn_name}({fn_args})")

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
    print(agent("What's the weather in Tokyo?"))
    print("\n---\n")
    print(agent("What is 42 * 17?"))
