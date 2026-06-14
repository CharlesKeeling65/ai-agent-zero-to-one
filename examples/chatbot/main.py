"""
Practice 1: Minimal LLM Chatbot

Learning Goals:
- Understand LLM message structure
- Learn how to call an LLM API
- Build a simple conversation loop

Setup:
    export OPENAI_API_KEY="your-key-here"
    pip install openai
    python main.py
"""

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
        user_input = input("\nYou: ")
        if user_input.lower() == "quit":
            break
        response = chat(user_input)
        print(f"\nBot: {response}")


if __name__ == "__main__":
    main()
