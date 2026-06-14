# Examples

Runnable code examples for each practice module.

## Setup

```bash
pip install openai
export OPENAI_API_KEY="your-key-here"
```

## Modules

| # | Module | Directory | Difficulty |
|---|--------|-----------|------------|
| 1 | Minimal LLM Chatbot | `chatbot/` | Beginner |
| 2 | Tool-using Agent | `tool-agent/` | Beginner |
| 3 | ReAct Agent | `react-agent/` | Intermediate |
| 4 | RAG Agent | `rag-agent/` | Intermediate |
| 5 | Multi-Agent Workflow | `multi-agent-workflow/` | Advanced |

## Running

```bash
cd examples/chatbot
python main.py
```

## Notes

- All examples use OpenAI API for simplicity
- You can adapt them for Anthropic Claude or other providers
- Mock data is used where real APIs would be needed
- `.env.example` is provided — never commit real API keys
