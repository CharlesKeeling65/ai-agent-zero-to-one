"""
Practice 5: Multi-Agent Workflow

Learning Goals:
- Define agent roles and responsibilities
- Implement task decomposition
- Coordinate multiple agents

Setup:
    export OPENAI_API_KEY="your-key-here"
    pip install openai
    python main.py
"""

import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def researcher(topic: str) -> str:
    """Research agent gathers information."""
    print("🔍 Researcher: Gathering information...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a research assistant. Provide key facts and findings about the topic in bullet points.",
            },
            {"role": "user", "content": f"Research this topic: {topic}"},
        ],
    )
    return response.choices[0].message.content


def writer(topic: str, research: str) -> str:
    """Writer agent creates content from research."""
    print("✍️  Writer: Creating draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a technical writer. Write a clear, well-structured article based on the research provided.",
            },
            {
                "role": "user",
                "content": f"Topic: {topic}\n\nResearch:\n{research}\n\nWrite a short article.",
            },
        ],
    )
    return response.choices[0].message.content


def reviewer(article: str) -> str:
    """Reviewer agent provides feedback."""
    print("📋 Reviewer: Reviewing draft...")
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a content reviewer. Provide constructive feedback and suggest improvements.",
            },
            {"role": "user", "content": f"Review this article:\n\n{article}"},
        ],
    )
    return response.choices[0].message.content


def workflow(topic: str) -> dict:
    """Run the multi-agent workflow."""
    print(f"\n🚀 Starting workflow for: {topic}\n")

    # Step 1: Research
    research = researcher(topic)
    print("✅ Research complete.\n")

    # Step 2: Write
    article = writer(topic, research)
    print("✅ Draft complete.\n")

    # Step 3: Review
    feedback = reviewer(article)
    print("✅ Review complete.\n")

    return {"research": research, "article": article, "feedback": feedback}


if __name__ == "__main__":
    result = workflow("The future of AI Agents")
    print("=" * 50)
    print("📄 FINAL ARTICLE:")
    print(result["article"])
    print("\n📋 FEEDBACK:")
    print(result["feedback"])
