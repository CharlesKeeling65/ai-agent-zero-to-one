"""
Practice 4: RAG Agent

Learning Goals:
- Load and chunk documents
- Create embeddings and search
- Generate grounded answers

Setup:
    export OPENAI_API_KEY="your-key-here"
    pip install openai
    python main.py
"""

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
    "Memory in agents allows maintaining context across interactions.",
    "Planning enables agents to break complex tasks into steps.",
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
    context = "\n".join(f"- {doc}" for doc in relevant)
    print(f"📚 Retrieved:\n{context}\n")

    # Generate answer
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "Answer based on the provided context. If the context doesn't contain the answer, say so.",
            },
            {
                "role": "user",
                "content": f"Context:\n{context}\n\nQuestion: {question}",
            },
        ],
    )
    return response.choices[0].message.content


if __name__ == "__main__":
    questions = [
        "What is ReAct?",
        "How do agents use tools?",
        "What is the capital of France?",  # Not in docs
    ]
    for q in questions:
        print(f"\n❓ Question: {q}")
        answer = rag_answer(q)
        print(f"✅ Answer: {answer}")
        print("-" * 50)
