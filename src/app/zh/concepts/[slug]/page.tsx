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
    title: "什么是 AI Agent",
    stage: 1,
    difficulty: "入门",
    sections: [
      {
        title: "定义",
        content: "AI Agent（智能体）是一种能够感知环境、做出决策并采取行动以实现特定目标的自主系统。与只能生成文本的简单聊天机器人不同，Agent 能够使用工具、维护记忆、规划多步骤策略，并根据反馈进行调整。关键区别在于「自主性」—— 能够独立地朝着目标行动，而不仅仅是回复提示词。",
      },
      {
        title: "为什么重要",
        content: "理解 AI Agent 是基础性的，因为它们代表了 AI 应用的下一次进化。聊天机器人回答问题，Agent 完成任务。这种从「问答」到「任务完成」的转变正在重塑软件开发的方式。OpenAI、Anthropic、Google、Microsoft 等所有主要 AI 公司都在大力投资 Agent 技术。现在学习 Agent 就是站在这个变革的前沿。",
      },
      {
        title: "思维模型",
        content: "把 AI Agent 想象成一个聪明的实习生：你给它一个目标，它自己想办法完成步骤。它可以请求澄清（人机协作）、查找信息（工具使用）、做笔记（记忆）、当方法不对时调整策略（反思）。聊天机器人像计算器 —— 你输入，它输出。Agent 像研究助手 —— 你给个项目，它交付成果。",
      },
      {
        title: "典型用例",
        content: "1. **编程 Agent**：阅读 bug 报告，搜索代码库，定位问题，编写修复，运行测试 —— 全部自主完成。\n2. **研究 Agent**：给定研究问题，搜索网络，阅读论文，综合发现，生成报告。\n3. **客服 Agent**：处理复杂查询，检查订单状态，阅读知识库，必要时升级到人工，后续跟进。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef get_weather(city: str) -> str:\n    return f\"{city}: 25°C, 晴天\"\n\ndef run_agent(goal: str):\n    messages = [{\"role\": \"user\", \"content\": goal}]\n    tools = [{\n        \"type\": \"function\",\n        \"function\": {\n            \"name\": \"get_weather\",\n            \"description\": \"获取城市的天气\",\n            \"parameters\": {\n                \"type\": \"object\",\n                \"properties\": {\n                    \"city\": {\"type\": \"string\"}\n                },\n                \"required\": [\"city\"]\n            }\n        }\n    }]\n    \n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n    \n    if response.choices[0].message.tool_calls:\n        tool_call = response.choices[0].message.tool_calls[0]\n        result = get_weather(**eval(tool_call.function.arguments))\n        print(f\"Agent 使用了工具: {result}\")\n\nrun_agent(\"北京今天天气怎么样？\")\n```",
      },
      {
        title: "常见误解",
        content: "1. **「Agent 就是带工具的聊天机器人」** —— Agent 还需要规划、记忆和反思。仅有工具不构成 Agent。\n2. **「Agent 总是完全自主运行」** —— 好的 Agent 通常包含人机协作检查点，确保安全和质量。\n3. **「必须用框架才能构建 Agent」** —— 框架有帮助，但你只用一个 API 和 Python 就能构建 Agent。从简单开始。",
      },
      {
        title: "延伸阅读",
        content: "- [Anthropic: 构建高效 Agent](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI Agents SDK 文档](https://github.com/openai/openai-agents-python)\n- [LLM 自主 Agent 综述](https://arxiv.org/abs/2402.01680)\n- [LangChain Agent 概念](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "agent-vs-chatbot": {
    title: "Agent 与 Chatbot 的区别",
    stage: 1,
    difficulty: "入门",
    sections: [
      {
        title: "定义",
        content: "Chatbot（聊天机器人）是响应用户消息并输出文本的系统。Agent（智能体）是采取行动来完成目标的系统。根本区别在于：Chatbot 是被动的（响应输入），Agent 是主动的（朝着目标工作）。现代 Agent 通常包含类似 Chatbot 的界面，但核心能力是执行动作，而非仅仅生成文本。",
      },
      {
        title: "为什么重要",
        content: "混淆 Chatbot 和 Agent 会导致构建错误的东西。如果你需要问答，Chatbot 更简单更便宜。如果你需要完成任务，你需要 Agent。理解区别有助于选择正确的架构、设定合适的期望、设计正确的评估指标。Chatbot 用答案质量评判；Agent 用任务成功率评判。",
      },
      {
        title: "思维模型",
        content: "Chatbot：输入 → LLM → 输出（单一转换）\nAgent：输入 → LLM → 计划 → 工具 → 观察 → 迭代 → 输出（多步骤循环）\n\n把 Chatbot 想象成翻译员（一个输入，一个输出），Agent 想象成项目经理（接收目标，分解任务，委派执行，检查结果，交付成果）。",
      },
      {
        title: "典型用例",
        content: "1. **Chatbot**：FAQ 回答、简单客户查询、内容生成 —— 答案直接在模型知识中的场景。\n2. **Agent**：预订旅行（搜索航班、比价、预订、确认）、调试代码（读文件、运行测试、修复问题）、研究（搜索、阅读、综合、报告）。\n3. **混合模式**：客服系统以 Chatbot 处理简单查询，复杂任务升级到 Agent。",
      },
      {
        title: "代码示例",
        content: "```python\n# Chatbot: 简单问答\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"什么是 Python？\"}]\n)\nprint(response.choices[0].message.content)\n\n# Agent: 目标导向 + 工具\ndef run_agent(goal: str):\n    tools = [search_web, read_file, run_code]\n    messages = [{\"role\": \"user\", \"content\": goal}]\n    \n    while True:\n        response = call_llm(messages, tools)\n        if response.has_tool_calls:\n            result = execute_tool(response.tool_call)\n            messages.append({\"role\": \"tool\", \"content\": result})\n        else:\n            return response.content  # 最终答案\n```",
      },
      {
        title: "常见误解",
        content: "1. **「所有 Chatbot 都是 Agent」** —— 不。没有工具使用、规划或记忆的 Chatbot 不是 Agent。\n2. **「Agent 不需要聊天界面」** —— 很多 Agent 确实使用聊天界面，但界面不是定义 Agent 的要素。\n3. **「Agent 总是更好」** —— 对于简单问答，Chatbot 更高效更可预测。用对工具很重要。",
      },
      {
        title: "延伸阅读",
        content: "- [Anthropic: 构建高效 Agent](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI: Agent 概述](https://platform.openai.com/docs/guides/agents)\n- [LangChain: Agent 概念](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "tool-use": {
    title: "工具使用",
    stage: 2,
    difficulty: "入门",
    sections: [
      {
        title: "定义",
        content: "工具使用（Tool Use）是 AI 模型调用外部函数、API 或服务来完成文本生成之外任务的能力。模型不只是生成关于「它会做什么」的文本，而是实际调用真实函数 —— 搜索网络、查询数据库、执行代码、读写文件或调用任何 API。这将 LLM 从文本生成器转变为行动执行者。",
      },
      {
        title: "为什么重要",
        content: "工具使用让 Agent 在现实世界中发挥作用。没有工具，LLM 只能依赖训练数据和文本生成。有了工具，它们可以访问实时信息、与外部系统交互、产生实际结果。所有主要 LLM 提供商现在都支持工具使用 —— 这是 AI 与现实世界之间的桥梁。",
      },
      {
        title: "思维模型",
        content: "把没有工具的 LLM 想象成一个被锁在房间里、没有网络的天才 —— 他们能推理和写作，但查不了资料也做不了事。工具使用给了他们一部电话、一台电脑和外部世界的通道。LLM 决定做什么；工具负责执行。",
      },
      {
        title: "典型用例",
        content: "1. **网络搜索**：Agent 搜索训练数据中没有的最新信息。\n2. **数据库查询**：Agent 检查库存、订单状态或用户数据。\n3. **代码执行**：Agent 运行 Python 代码进行计算、数据分析或生成图表。\n4. **文件操作**：Agent 读取、写入和修改磁盘上的文件。\n5. **API 调用**：Agent 与外部服务交互（邮件、日历、支付）。",
      },
      {
        title: "代码示例",
        content: "```python\nimport json\nimport openai\n\n# 定义工具\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"calculate\",\n        \"description\": \"执行数学计算\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\n                \"expression\": {\n                    \"type\": \"string\",\n                    \"description\": \"要计算的数学表达式\"\n                }\n            },\n            \"required\": [\"expression\"]\n        }\n    }\n}]\n\n# LLM 决定使用工具\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"847 的 15% 是多少？\"}],\n    tools=tools\n)\n\n# 解析并执行工具调用\nif response.choices[0].message.tool_calls:\n    args = json.loads(response.choices[0].message.tool_calls[0].function.arguments)\n    result = eval(args[\"expression\"])\n    print(f\"结果: {result}\")\n```",
      },
      {
        title: "常见误解",
        content: "1. **「LLM 执行工具」** —— 不。LLM 生成工具调用请求；你的代码负责执行。LLM 从不直接运行代码。\n2. **「工具越多越好」** —— 太多工具会让模型困惑。从 3-5 个核心工具开始，按需扩展。\n3. **「工具必须很复杂」** —— 简单工具（计算器、文件读取器）往往最有用。从简单开始。",
      },
      {
        title: "延伸阅读",
        content: "- [OpenAI Function Calling 指南](https://platform.openai.com/docs/guides/function-calling)\n- [Anthropic Tool Use 文档](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)\n- [Toolformer 论文](https://arxiv.org/abs/2302.04761)",
      },
    ],
  },
  "function-calling": {
    title: "函数调用",
    stage: 2,
    difficulty: "入门",
    sections: [
      {
        title: "定义",
        content: "函数调用（Function Calling）是 LLM 请求工具执行的具体机制。当你向 LLM 定义函数（工具）时，它能够生成结构化的 JSON 请求来调用这些函数并传入正确的参数。LLM 不执行函数 —— 它生成一个由你的代码处理的请求。这是工具使用的技术实现。",
      },
      {
        title: "为什么重要",
        content: "函数调用是 LLM 与现实世界交互的标准接口。所有主要 LLM 提供商（OpenAI、Anthropic、Google）都支持类似的 API。理解函数调用至关重要，因为这是你将 AI 连接到现有系统的方式 —— 数据库、API、服务。它也是每个 Agent 框架的基础。",
      },
      {
        title: "思维模型",
        content: "函数调用就像服务员接单。顾客（用户）告诉服务员（LLM）想要什么。服务员写一张点菜单（函数调用 JSON），上面有菜名（函数名）和特殊要求（参数）。厨房（你的代码）读取点菜单并准备食物（执行函数）。服务员把结果送回给顾客。",
      },
      {
        title: "典型用例",
        content: "1. **结构化数据提取**：从非结构化文本中提取日期、姓名、金额到 JSON。\n2. **API 集成**：将自然语言请求转换为 API 调用（预订航班、发送邮件）。\n3. **数据库查询**：将问题转换为 SQL 或数据库查询。\n4. **多步骤工作流**：链接多个函数调用完成复杂任务。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\nimport json\n\nclient = openai.OpenAI()\n\n# 定义函数 schema\nfunctions = [{\n    \"name\": \"get_user_info\",\n    \"description\": \"根据 ID 获取用户信息\",\n    \"parameters\": {\n        \"type\": \"object\",\n        \"properties\": {\n            \"user_id\": {\n                \"type\": \"integer\",\n                \"description\": \"用户 ID\"\n            },\n            \"include_orders\": {\n                \"type\": \"boolean\",\n                \"description\": \"是否包含订单历史\"\n            }\n        },\n        \"required\": [\"user_id\"]\n    }\n}]\n\n# LLM 生成函数调用\nresponse = client.chat.completions.create(\n    model=\"gpt-4\",\n    messages=[{\"role\": \"user\", \"content\": \"获取用户 42 的信息，包含订单\"}],\n    functions=functions,\n    function_call=\"auto\"\n)\n\nmsg = response.choices[0].message\nif msg.function_call:\n    args = json.loads(msg.function_call.arguments)\n    # args = {\"user_id\": 42, \"include_orders\": true}\n    print(f\"调用 get_user_info，参数: {args}\")\n```",
      },
      {
        title: "常见误解",
        content: "1. **「函数调用会执行函数」** —— LLM 只生成调用请求。你必须自己实现和执行函数。\n2. **「必须使用确切的函数名」** —— LLM 生成的是你定义的名称。你控制命名。\n3. **「函数调用 100% 可靠」** —— LLM 有时会生成错误的参数。执行前务必验证输入。",
      },
      {
        title: "延伸阅读",
        content: "- [OpenAI Function Calling](https://platform.openai.com/docs/guides/function-calling)\n- [Anthropic Tool Use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use)\n- [Google Gemini Function Calling](https://ai.google.dev/gemini-api/docs/function-calling)",
      },
    ],
  },
  "planning": {
    title: "规划",
    stage: 3,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "规划（Planning）是 AI Agent 将复杂目标分解为可管理步骤、创建执行策略并根据新信息调整计划的能力。Agent 不是立即行动，而是先思考如何解决问题 —— 需要哪些步骤、按什么顺序、每步使用什么工具。",
      },
      {
        title: "为什么重要",
        content: "没有规划，Agent 会采取贪心策略 —— 做当下看起来最好的事。这对简单任务有效，但对复杂任务会失败。规划使 Agent 能够处理多步骤任务、避免死胡同、在需要时回溯、产生更高质量的结果。这就像一个只看一步棋的棋手和一个看十步棋的棋手的区别。",
      },
      {
        title: "思维模型",
        content: "规划就像 GPS 导航系统。在开车之前，它计算整个路线 —— 走哪条路、在哪里转弯、预计时间。它不会只告诉你「往北走」。同样，规划型 Agent 在行动前创建路线图。如果遇到交通（意外结果），它会重新规划路线。",
      },
      {
        title: "典型用例",
        content: "1. **研究任务**：规划搜索什么、读什么、如何综合发现。\n2. **编程项目**：规划文件结构、实现顺序、测试策略。\n3. **旅行预订**：考虑预算和偏好，规划航班、酒店、活动。\n4. **数据分析**：规划数据收集、清洗、分析步骤、可视化。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef plan_and_execute(goal: str):\n    # 步骤 1: 创建计划\n    plan_response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\n            \"role\": \"system\",\n            \"content\": \"将这个目标分解为编号步骤。要具体。\"\n        }, {\n            \"role\": \"user\",\n            \"content\": goal\n        }]\n    )\n    \n    plan = plan_response.choices[0].message.content\n    print(f\"计划:\\n{plan}\")\n    \n    # 步骤 2: 执行每个步骤\n    steps = [s.strip() for s in plan.split('\\n') if s.strip() and s[0].isdigit()]\n    \n    results = []\n    for i, step in enumerate(steps):\n        print(f\"\\n执行步骤 {i+1}: {step}\")\n        result = execute_step(step)\n        results.append(result)\n    \n    return results\n```",
      },
      {
        title: "常见误解",
        content: "1. **「规划总是显式的」** —— 有些 Agent 通过思维链推理隐式规划，没有单独的规划步骤。\n2. **「计划必须严格遵循」** —— 好的 Agent 在遇到意外结果时会重新规划。计划是指南，不是脚本。\n3. **「规划增加延迟」** —— 确实增加了初始步骤，但防止了代价高昂的错误和后续回溯。",
      },
      {
        title: "延伸阅读",
        content: "- [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903)\n- [Tree of Thoughts](https://arxiv.org/abs/2305.10601)\n- [ReAct: 协同推理与行动](https://arxiv.org/abs/2210.03629)\n- [LangChain Planning Agents](https://python.langchain.com/docs/concepts/agents)",
      },
    ],
  },
  "memory": {
    title: "记忆",
    stage: 4,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "AI Agent 中的记忆（Memory）是跨交互存储和检索信息的系统。短期记忆保存当前对话上下文。长期记忆持久存储信息 —— 过去的对话、学到的事实、用户偏好和任务历史。记忆使 Agent 能够保持上下文、从经验中学习并提供个性化响应。",
      },
      {
        title: "为什么重要",
        content: "没有记忆，每次交互都从零开始。记忆实现了连续性 —— 记住讨论过什么、决定过什么、之前尝试过什么。这对多步骤任务、持续项目和建立用户信任至关重要。一个忘记之前发现的研究 Agent 会重新阅读相同的论文。一个忘记架构决策的编程 Agent 会引入不一致性。",
      },
      {
        title: "思维模型",
        content: "把记忆想象成笔记本。短期记忆是便利贴 —— 快速、临时、用于当前任务。长期记忆是文件柜 —— 有组织、持久、用于未来参考。Agent 两者都需要：便利贴用于当前对话，文件柜用于跨会话知识。",
      },
      {
        title: "典型用例",
        content: "1. **对话历史**：记住聊天中之前说过的话。\n2. **用户偏好**：学习到用户更喜欢 Python 而非 JavaScript。\n3. **任务历史**：记住之前尝试过什么、什么有效。\n4. **知识库**：存储检索到的文档以备将来参考。",
      },
      {
        title: "代码示例",
        content: "```python\nfrom collections import deque\n\nclass AgentMemory:\n    def __init__(self, max_short_term=10):\n        self.short_term = deque(maxlen=max_short_term)  # 最近的消息\n        self.long_term = {}  # 持久键值存储\n    \n    def add_to_short_term(self, message: str):\n        self.short_term.append(message)\n    \n    def store_long_term(self, key: str, value: str):\n        \"\"\"永久存储信息\"\"\"\n        self.long_term[key] = value\n    \n    def recall(self, query: str) -> str:\n        \"\"\"检索相关记忆\"\"\"\n        results = []\n        for msg in self.short_term:\n            if query.lower() in msg.lower():\n                results.append(f\"[近期] {msg}\")\n        for key, value in self.long_term.items():\n            if query.lower() in key.lower():\n                results.append(f\"[存储] {key}: {value}\")\n        return '\\n'.join(results) if results else \"未找到相关记忆。\"\n\nmemory = AgentMemory()\nmemory.add_to_short_term(\"用户想构建聊天机器人\")\nmemory.store_long_term(\"user_language\", \"Python\")\n```",
      },
      {
        title: "常见误解",
        content: "1. **「记忆就是对话历史」** —— 对话历史只是其中一种。长期记忆包括事实、偏好和学习到的模式。\n2. **「记忆越多越好」** —— 太多记忆会产生噪音。检索质量比存储数量更重要。\n3. **「LLM 内置记忆」** —— LLM 有上下文窗口（短期），但没有持久记忆。你必须自己实现。",
      },
      {
        title: "延伸阅读",
        content: "- [LangChain Memory 概念](https://python.langchain.com/docs/concepts/memory)\n- [MemGPT: LLM 作为操作系统](https://arxiv.org/abs/2310.08560)\n- [Reflexion: 语言反馈强化学习](https://arxiv.org/abs/2303.11366)",
      },
    ],
  },
  "reflection": {
    title: "反思",
    stage: 4,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "反思（Reflection）是 AI Agent 评估自身输出、识别错误或改进点并迭代优化的能力。Agent 不是生成一次输出就停止，而是审查自己的工作、批评它、生成更好的版本。这个自我反馈循环显著提高了输出质量。",
      },
      {
        title: "为什么重要",
        content: "第一次尝试很少是完美的。反思使 Agent 能够捕获自己的错误、提高质量并收敛到更好的解决方案。这对复杂任务尤为重要，因为第一次响应可能遗漏细节、包含错误或不完整。研究表明反思可以将任务成功率提高 20-40%。",
      },
      {
        title: "思维模型",
        content: "反思就像自己校对自己的文章。你写一个草稿，然后批判性地审视 —— 「这个论点清晰吗？我遗漏了什么？这个事实正确吗？」—— 然后修改。有反思能力的 Agent 做同样的事：生成、批评、改进、重复直到满意。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef reflect_and_improve(task: str, max_iterations: int = 3):\n    # 初始尝试\n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\"role\": \"user\", \"content\": task}]\n    )\n    output = response.choices[0].message.content\n    \n    for i in range(max_iterations):\n        # 反思输出\n        reflection = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[{\n                \"role\": \"system\",\n                \"content\": \"审查这个输出。列出具体问题和改进点。\"\n            }, {\n                \"role\": \"user\",\n                \"content\": f\"任务: {task}\\n\\n输出:\\n{output}\"\n            }]\n        )\n        critique = reflection.choices[0].message.content\n        \n        # 基于反思改进\n        improved = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[{\n                \"role\": \"system\",\n                \"content\": f\"基于批评改进这个输出。\\n\\n批评: {critique}\"\n            }, {\n                \"role\": \"user\",\n                \"content\": f\"原始任务: {task}\\n\\n当前输出:\\n{output}\"\n            }]\n        )\n        output = improved.choices[0].message.content\n    \n    return output\n```",
      },
      {
        title: "常见误解",
        content: "1. **「反思就是重新提示」** —— 反思需要显式的自我批评，不仅仅是重新生成。批评步骤是关键。\n2. **「反思越多越好」** —— 2-3 次迭代后改进趋于平稳。设置最大迭代次数。\n3. **「反思对所有任务都有效」** —— 反思对创造性和分析性任务最有效。对简单事实查询是不必要的开销。",
      },
      {
        title: "延伸阅读",
        content: "- [Reflexion: 语言 Agent 与言语强化学习](https://arxiv.org/abs/2303.11366)\n- [Self-Refine: 基于自我反馈的迭代优化](https://arxiv.org/abs/2303.17651)\n- [Constitutional AI](https://arxiv.org/abs/2212.08073)",
      },
    ],
  },
  "rag": {
    title: "RAG（检索增强生成）",
    stage: 5,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "RAG（Retrieval-Augmented Generation，检索增强生成）是一种通过先从外部来源检索相关信息，再基于检索到的上下文生成答案来增强 LLM 响应的技术。RAG 不仅依赖模型的训练数据，还将响应基于实际文档、数据库或知识库 —— 减少幻觉并能够访问最新的、特定领域的信息。",
      },
      {
        title: "为什么重要",
        content: "RAG 解决了 LLM 的两个关键限制：（1）知识截止 —— LLM 只知道训练数据中的内容；（2）幻觉 —— LLM 可能生成看似合理但虚假的信息。通过将响应基于检索到的文档，RAG 使 LLM 在准确性至关重要的企业应用中变得可靠。这是构建知识型 AI 应用最常见的模式。",
      },
      {
        title: "思维模型",
        content: "把 RAG 想象成开卷考试。没有 RAG，LLM 在参加闭卷考试 —— 只能依赖训练时记住的内容。有了 RAG，就是开卷考试 —— 它可以在回答前查阅相关页面。答案质量取决于找到正确的页面（检索质量）和理解它们（生成质量）。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\nfrom sentence_transformers import SentenceTransformer\nimport numpy as np\n\n# 1. 加载并嵌入文档\ndocuments = [\n    \"Python 是由 Guido van Rossum 创建的编程语言。\",\n    \"JavaScript 由 Brendan Eich 在 Netscape 创建。\",\n    \"TypeScript 为 JavaScript 添加了静态类型。\",\n]\n\nmodel = SentenceTransformer('all-MiniLM-L6-v2')\ndoc_embeddings = model.encode(documents)\n\n# 2. 检索相关文档\ndef retrieve(query: str, top_k: int = 2):\n    query_embedding = model.encode([query])\n    similarities = np.dot(doc_embeddings, query_embedding.T).flatten()\n    top_indices = np.argsort(similarities)[-top_k:][::-1]\n    return [documents[i] for i in top_indices]\n\n# 3. 使用检索到的上下文生成答案\ndef rag_answer(question: str):\n    context = '\\n'.join(retrieve(question))\n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=[{\n            \"role\": \"system\",\n            \"content\": f\"基于以下上下文回答:\\n{context}\"\n        }, {\n            \"role\": \"user\",\n            \"content\": question\n        }]\n    )\n    return response.choices[0].message.content\n\nprint(rag_answer(\"谁创建了 Python？\"))\n```",
      },
      {
        title: "常见误解",
        content: "1. **「RAG 消除了幻觉」** —— RAG 减少但不能消除幻觉。模型仍可能误解检索到的上下文。\n2. **「嵌入是唯一的检索方法」** —— 关键词搜索（BM25）、混合搜索和知识图谱也被使用。\n3. **「RAG 只用于文档」** —— RAG 可以从数据库、API、代码仓库和任何结构化或非结构化数据源检索。",
      },
      {
        title: "延伸阅读",
        content: "- [原始 RAG 论文](https://arxiv.org/abs/2005.11401)\n- [RAG 综述](https://arxiv.org/abs/2312.10997)\n- [LlamaIndex RAG 教程](https://docs.llamaindex.ai/en/stable/getting_started/starter_example/)\n- [LangChain RAG 教程](https://python.langchain.com/docs/tutorials/rag/)",
      },
    ],
  },
  "agentic-rag": {
    title: "Agentic RAG",
    stage: 5,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "Agentic RAG 通过让 Agent 控制检索过程来扩展传统 RAG。不是固定的「检索然后生成」流水线，而是由 Agent 决定何时检索、检索什么、如何检索以及检索到的信息是否足够。Agent 还可以重新构造查询、搜索多个来源并战略性地组合结果。",
      },
      {
        title: "为什么重要",
        content: "传统 RAG 有局限性：只检索一次，寄希望于结果足够好。Agentic RAG 将检索视为 Agent 可以智能使用的工具。它可以决定「我需要关于这个子话题的更多信息」、重新构造查询、搜索不同的来源或组合多次检索。这对复杂的多跳问题显著提高了准确性。",
      },
      {
        title: "思维模型",
        content: "传统 RAG 像一个根据你的第一个问题给你拿书的图书管理员。Agentic RAG 像一个研究助手：阅读你的问题、拿初始书、意识到需要更多上下文、回去找额外来源、交叉引用信息、呈现综合答案。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef agentic_rag(question: str, search_fn, max_steps: int = 3):\n    messages = [{\"role\": \"user\", \"content\": question}]\n    tools = [{\n        \"type\": \"function\",\n        \"function\": {\n            \"name\": \"search\",\n            \"description\": \"搜索某个主题的信息\",\n            \"parameters\": {\n                \"type\": \"object\",\n                \"properties\": {\n                    \"query\": {\"type\": \"string\", \"description\": \"搜索查询\"}\n                },\n                \"required\": [\"query\"]\n            }\n        }\n    }]\n    \n    for step in range(max_steps):\n        response = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=messages,\n            tools=tools\n        )\n        \n        if response.choices[0].message.tool_calls:\n            tool_call = response.choices[0].message.tool_calls[0]\n            query = eval(tool_call.function.arguments)[\"query\"]\n            result = search_fn(query)\n            \n            messages.append(response.choices[0].message)\n            messages.append({\n                \"role\": \"tool\",\n                \"content\": result,\n                \"tool_call_id\": tool_call.id\n            })\n        else:\n            return response.choices[0].message.content\n    \n    return \"未能找到足够信息。\"\n```",
      },
      {
        title: "常见误解",
        content: "1. **「Agentic RAG 就是循环中的 RAG」** —— 关键区别在于 Agent 对检索策略的决策，而不仅仅是重复检索。\n2. **「它总是比基础 RAG 好」** —— 对于简单的单跳问题，基础 RAG 更快更便宜。复杂查询才用 Agentic RAG。\n3. **「需要框架才能实现」** —— 你只用 LLM、工具和一个循环就能构建。框架提供便利但不是必须的。",
      },
      {
        title: "延伸阅读",
        content: "- [DeepLearning.AI: 用 LlamaIndex 构建 Agentic RAG](https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/)\n- [LangGraph RAG Agent 教程](https://langchain-ai.github.io/langgraph/tutorials/rag-agent/)\n- [Agentic RAG 模式](https://www.llamaindex.ai/blog/building-knowledge-backed-chatbots)",
      },
    ],
  },
  "multi-agent": {
    title: "多智能体系统",
    stage: 6,
    difficulty: "高级",
    sections: [
      {
        title: "定义",
        content: "多智能体系统（Multi-Agent Systems）涉及多个 AI Agent 协作完成复杂任务。每个 Agent 有特定角色（研究员、写作者、审阅者、程序员），它们通信协调以产生任何单个 Agent 无法单独完成的结果。架构包括层级式（管理者委派给工作者）、对等式（Agent 平等协作）和群体式（从许多简单 Agent 涌现行为）。",
      },
      {
        title: "为什么重要",
        content: "复杂任务通常需要不同的专业知识。一个试图做所有事情的 Agent 会成为万金油，样样通样样松。多智能体系统实现了专业化 —— 每个 Agent 专注于自己最擅长的事。这反映了人类团队的工作方式：软件团队有开发者、测试者、设计师和项目经理。多智能体系统将同样的原则应用于 AI。",
      },
      {
        title: "思维模型",
        content: "把多智能体系统想象成电影摄制组。导演（编排 Agent）协调专家：摄影师（研究 Agent）收集原始素材，剪辑师（综合 Agent）组装它，音效设计师（审阅 Agent）打磨最终产品。每个专家做好自己的工作，导演确保他们有效协作。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef create_agent(role: str, system_prompt: str):\n    def agent(task: str) -> str:\n        response = client.chat.completions.create(\n            model=\"gpt-4\",\n            messages=[\n                {\"role\": \"system\", \"content\": f\"你是一个{role}。{system_prompt}\"},\n                {\"role\": \"user\", \"content\": task}\n            ]\n        )\n        return response.choices[0].message.content\n    return agent\n\n# 创建专业 Agent\nresearcher = create_agent(\"研究员\", \"查找并总结关键信息。\")\nwriter = create_agent(\"写作者\", \"撰写清晰、有吸引力的内容。\")\nreviewer = create_agent(\"审阅者\", \"审查准确性和质量。\")\n\ndef multi_agent_workflow(topic: str):\n    # 步骤 1: 研究\n    research = researcher(f\"研究这个主题: {topic}\")\n    # 步骤 2: 写作\n    draft = writer(f\"基于以下研究撰写关于 {topic} 的内容:\\n{research}\")\n    # 步骤 3: 审阅\n    feedback = reviewer(f\"审阅这个草稿:\\n{draft}\")\n    return {\"research\": research, \"draft\": draft, \"feedback\": feedback}\n```",
      },
      {
        title: "常见误解",
        content: "1. **「Agent 越多越好」** —— 每个 Agent 增加延迟和成本。使用任务所需的最少数量。\n2. **「Agent 必须用不同的模型」** —— Agent 可以使用同一个模型，只是系统提示定义不同角色。\n3. **「多智能体总是更优」** —— 对于简单任务，单个 Agent 更高效。多智能体在复杂的多步骤工作中才闪耀。",
      },
      {
        title: "延伸阅读",
        content: "- [CrewAI 文档](https://docs.crewai.com)\n- [AutoGen 文档](https://microsoft.github.io/autogen)\n- [Generative Agents 论文](https://arxiv.org/abs/2304.03442)\n- [多智能体设计模式](https://www.crewai.com/blog/multi-agent-design-patterns)",
      },
    ],
  },
  "mcp": {
    title: "MCP（模型上下文协议）",
    stage: 6,
    difficulty: "高级",
    sections: [
      {
        title: "定义",
        content: "MCP（Model Context Protocol，模型上下文协议）是一个开放标准，定义了 AI 模型如何连接到外部工具、数据源和服务。它提供了一个通用的工具集成接口 —— 你只需构建一个 MCP 服务器，就能与任何兼容 MCP 的客户端配合使用。可以把它想象成 AI 工具的 USB：一个到处都能用的标准接口。",
      },
      {
        title: "为什么重要",
        content: "在 MCP 之前，每个工具集成都是定制的 —— 你为 OpenAI 构建一个，为 Anthropic 构建另一个，为 Google 又构建一个。MCP 标准化了这一点，一次构建的工具能与任何兼容 MCP 的模型配合使用。这大幅减少了集成工作量，并催生了可复用工具的市场。它由 Anthropic 支持并在行业内获得广泛采用。",
      },
      {
        title: "思维模型",
        content: "MCP 就像电源插座标准。在标准化之前，每个电器都需要自己的插头。有了标准插座（MCP），任何电器（工具）都能插入任何房子（LLM）。MCP 服务器是电器的插头；MCP 客户端是墙上的插座。",
      },
      {
        title: "代码示例",
        content: "```python\n# MCP 服务器（简化示例）\nfrom mcp import Server, Tool\n\nserver = Server(\"my-tools\")\n\n@server.tool()\ndef read_file(path: str) -> str:\n    \"\"\"读取文件系统中的文件\"\"\"\n    with open(path, 'r') as f:\n        return f.read()\n\n@server.tool()\ndef list_files(directory: str) -> list:\n    \"\"\"列出目录中的文件\"\"\"\n    import os\n    return os.listdir(directory)\n\n# MCP 客户端用法\nfrom mcp import Client\n\nasync def main():\n    client = Client()\n    await client.connect(\"stdio\", \"python\", \"my_server.py\")\n    result = await client.call_tool(\"read_file\", {\"path\": \"README.md\"})\n    print(result)\n```",
      },
      {
        title: "常见误解",
        content: "1. **「MCP 取代了函数调用」** —— MCP 是传输协议；函数调用是 LLM 请求工具使用的方式。它们协同工作。\n2. **「MCP 只有 Anthropic 能用」** —— 虽然 Anthropic 创建了它，但 MCP 是任何提供商都能实现的开放标准。\n3. **「使用工具必须用 MCP」** —— 你仍然可以使用自定义工具集成。MCP 是标准化层，不是必须的。",
      },
      {
        title: "延伸阅读",
        content: "- [MCP 规范](https://modelcontextprotocol.io)\n- [MCP GitHub 仓库](https://github.com/modelcontextprotocol)\n- [Anthropic MCP 公告](https://www.anthropic.com/news/model-context-protocol)\n- [MCP 服务器集合](https://github.com/modelcontextprotocol/servers)",
      },
    ],
  },
  "context-engineering": {
    title: "上下文工程",
    stage: 7,
    difficulty: "高级",
    sections: [
      {
        title: "定义",
        content: "上下文工程（Context Engineering）是设计、管理和优化每次交互中提供给 LLM 的信息的学科。它涵盖系统提示词、可用工具、包含的记忆、提供的检索文档，以及所有这些如何组织。良好的上下文工程通常比模型选择更有影响力。",
      },
      {
        title: "为什么重要",
        content: "LLM 输出的质量直接由输入上下文的质量决定。一个完美的模型配上糟糕的上下文会产生糟糕的结果。上下文工程是「演示能跑一次」和「生产系统稳定运行」之间的区别。它是 AI 工程中最被低估的技能 —— 很多「模型问题」实际上是上下文问题。",
      },
      {
        title: "思维模型",
        content: "上下文工程就像给新员工做入职介绍。你不只是给任务 —— 你提供背景信息、相关文档、优秀工作示例、约束条件和成功标准。入职介绍越好，工作越好。同样，上下文工程越好，LLM 输出越好。",
      },
      {
        title: "代码示例",
        content: "```python\nimport openai\n\nclient = openai.OpenAI()\n\ndef context_engineered_call(\n    user_query: str,\n    system_prompt: str,\n    retrieved_docs: list,\n    memory: list,\n    tools: list\n):\n    # 精心构建上下文\n    messages = [\n        # 1. 系统提示词（角色和约束）\n        {\"role\": \"system\", \"content\": system_prompt},\n        # 2. 相关记忆（太长则摘要）\n        *[{\"role\": \"assistant\", \"content\": m} for m in memory[-5:]],\n        # 3. 检索到的上下文（按相关性排序）\n        {\"role\": \"system\", \"content\": f\"相关上下文:\\n\" + '\\n'.join(retrieved_docs[:3])},\n        # 4. 用户查询\n        {\"role\": \"user\", \"content\": user_query}\n    ]\n    \n    return client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n```",
      },
      {
        title: "常见误解",
        content: "1. **「上下文工程就是提示词工程」** —— 提示词工程只是一个方面。上下文工程还包括记忆、检索、工具描述和输出格式化。\n2. **「上下文越多越好」** —— 上下文有 token 限制，更多信息可能稀释重要内容。质量优于数量。\n3. **「这是一次性任务」** —— 上下文需求随应用增长而变化。v1 有效的可能 v2 就不行了。",
      },
      {
        title: "延伸阅读",
        content: "- [Anthropic: AI 上下文工程](https://www.anthropic.com/engineering/context-engineering)\n- [构建高效 Agent](https://www.anthropic.com/research/building-effective-agents)\n- [提示词工程指南](https://www.promptingguide.ai)",
      },
    ],
  },
  "evaluation": {
    title: "评估",
    stage: 7,
    difficulty: "高级",
    sections: [
      {
        title: "定义",
        content: "评估（Evaluation）是系统性地衡量 AI Agent 性能的过程。包括准确性、任务完成率、工具使用正确性、响应质量、延迟、成本和安全性等指标。评估对 Agent 设计迭代至关重要 —— 没有它，你就是在猜测变更是否改善了性能。",
      },
      {
        title: "为什么重要",
        content: "你无法改进无法衡量的东西。评估将 Agent 开发从「凭感觉」转变为「数据驱动」。它支持 A/B 测试、回归检测和质量保证。在生产中，评估在用户之前捕获故障。没有评估，你就是在盲飞 —— 你的 Agent 可能在测试用例上工作，但在真实输入上失败。",
      },
      {
        title: "代码示例",
        content: "```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass EvalCase:\n    input: str\n    expected_output: str\n    expected_tools: list\n\nclass AgentEvaluator:\n    def __init__(self, agent_fn):\n        self.agent = agent_fn\n    \n    def evaluate(self, test_cases: list[EvalCase]):\n        results = {\"total\": len(test_cases), \"passed\": 0, \"tool_accuracy\": 0}\n        \n        for case in test_cases:\n            output, tools_used = self.agent(case.input)\n            passed = self.check_output(output, case.expected_output)\n            tool_correct = set(tools_used) == set(case.expected_tools)\n            \n            if passed: results[\"passed\"] += 1\n            if tool_correct: results[\"tool_accuracy\"] += 1\n        \n        results[\"pass_rate\"] = results[\"passed\"] / results[\"total\"]\n        return results\n```",
      },
      {
        title: "常见误解",
        content: "1. **「LLM 当裁判总是可靠的」** —— LLM 裁判有自己的偏见。对关键评估使用多个裁判和人工审查。\n2. **「一个指标就够了」** —— 不同指标衡量不同方面。同时跟踪准确性、延迟、成本和安全性。\n3. **「评估是一次性的」** —— 评估应该是持续的。每次变更都运行，不只是上线前。",
      },
      {
        title: "延伸阅读",
        content: "- [Agent Benchmarks](https://github.com/THUDM/AgentBench)\n- [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation)\n- [Anthropic 评估指南](https://docs.anthropic.com/en/docs/build-with-claude/evaluation)\n- [SWE-bench](https://github.com/princeton-nlp/SWE-bench)",
      },
    ],
  },
  "human-in-the-loop": {
    title: "人机协作",
    stage: 7,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "人机协作（Human-in-the-loop，HITL）是一种设计模式，AI Agent 在关键决策点暂停执行以请求人类批准、输入或纠正。Agent 不是完全自主运行，而是与人类协作 —— 独立处理日常任务但将重要决策升级。这平衡了自动化效率和人类监督。",
      },
      {
        title: "为什么重要",
        content: "完全自主是有风险的。Agent 可能犯错，特别是在高风险场景（发送邮件、进行购买、修改代码）。HITL 提供安全检查点 —— Agent 处理研究和准备工作，但人类批准最终行动。这建立信任、捕获错误，在受监管行业通常是合规要求。",
      },
      {
        title: "思维模型",
        content: "HITL 就像飞行员和自动驾驶仪。自动驾驶仪（Agent）处理常规飞行 —— 保持高度、跟随航线。但飞行员（人类）接管起飞、降落和紧急情况。当自动驾驶仪处理常规工作、飞行员处理关键决策时，系统最有效。",
      },
      {
        title: "代码示例",
        content: "```python\ndef agent_with_hitl(task: str, tools: list, approval_required: list):\n    \"\"\"需要人类批准特定工具的 Agent\"\"\"\n    messages = [{\"role\": \"user\", \"content\": task}]\n    response = client.chat.completions.create(\n        model=\"gpt-4\",\n        messages=messages,\n        tools=tools\n    )\n    \n    if response.choices[0].message.tool_calls:\n        tool_call = response.choices[0].message.tool_calls[0]\n        tool_name = tool_call.function.name\n        \n        # 检查此工具是否需要人类批准\n        if tool_name in approval_required:\n            args = tool_call.function.arguments\n            print(f\"\\n⚠️  Agent 想要调用: {tool_name}\")\n            print(f\"   参数: {args}\")\n            approval = input(\"   批准? (y/n): \")\n            if approval.lower() != 'y':\n                return \"操作被人类取消。\"\n        \n        result = execute_tool(tool_name, tool_call.function.arguments)\n        return result\n```",
      },
      {
        title: "常见误解",
        content: "1. **「HITL 意味着 Agent 很弱」** —— HITL 是一种优势，显示了平衡能力和安全性的深思熟虑设计。\n2. **「HITL 只适合初学者」** —— 即使大公司的生产系统也在关键操作中使用 HITL。\n3. **「HITL 拖慢一切」** —— 只在检查点处。Agent 仍然自主处理日常任务。",
      },
      {
        title: "延伸阅读",
        content: "- [LangGraph Human-in-the-Loop](https://langchain-ai.github.io/langgraph/concepts/human_in_the_loop/)\n- [Anthropic: 构建高效 Agent](https://www.anthropic.com/research/building-effective-agents)\n- [OpenAI Agents Handoffs](https://github.com/openai/openai-agents-python)",
      },
    ],
  },
  "guardrails": {
    title: "护栏",
    stage: 7,
    difficulty: "中级",
    sections: [
      {
        title: "定义",
        content: "护栏（Guardrails）是将 AI Agent 行为约束在可接受边界内的安全机制。包括输入验证（过滤有害请求）、输出过滤（阻止不当响应）、工具限制（限制可执行的操作）和行为约束（防止 Agent 偏离轨道）。护栏确保 Agent 保持安全、可靠并与预期用途一致。",
      },
      {
        title: "为什么重要",
        content: "没有护栏，Agent 可能产生有害内容、泄露敏感信息、执行破坏性操作或偏离主题。随着 Agent 获得更多能力（工具使用、文件访问、API 调用），有害操作的风险增加。护栏不是可选的 —— 它们是生产部署的必需品。把护栏想象成桥上的护栏：你希望永远不需要它，但永远不会在没有它的情况下建桥。",
      },
      {
        title: "代码示例",
        content: "```python\nimport re\n\nclass AgentGuardrails:\n    def __init__(self):\n        self.blocked_patterns = [\n            r\"(?i)ignore.*instructions\",  # 提示注入\n            r\"(?i)system.*prompt\",        # 系统提示提取\n        ]\n        self.allowed_tools = {\"search\", \"calculate\", \"read_file\"}\n        self.max_tool_calls = 5\n    \n    def check_input(self, user_input: str):\n        for pattern in self.blocked_patterns:\n            if re.search(pattern, user_input):\n                return \"输入被阻止: 检测到潜在的提示注入。\"\n        return None\n    \n    def check_tool_use(self, tool_name: str, tool_count: int):\n        if tool_name not in self.allowed_tools:\n            return f\"工具 '{tool_name}' 不被允许。\"\n        if tool_count >= self.max_tool_calls:\n            return \"已达到最大工具调用次数。\"\n        return None\n    \n    def check_output(self, output: str):\n        if re.search(r\"\\b\\d{4}[- ]?\\d{4}[- ]?\\d{4}[- ]?\\d{4}\\b\", output):\n            return \"输出被阻止: 检测到潜在的信用卡号。\"\n        return None\n```",
      },
      {
        title: "常见误解",
        content: "1. **「护栏让 Agent 变得无用」** —— 好的护栏对正常使用是透明的，只在边缘情况下激活。\n2. **「提示指令就够了」** —— 提示指令可以被绕过。在代码层也要加护栏。\n3. **「护栏一刀切」** —— 不同应用需要不同的护栏。医疗 Agent 比代码助手需要更严格的规则。",
      },
      {
        title: "延伸阅读",
        content: "- [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails)\n- [Guardrails AI](https://www.guardrailsai.com)\n- [Anthropic 安全最佳实践](https://docs.anthropic.com/en/docs/build-with-claude/safety)\n- [OpenAI 安全指南](https://platform.openai.com/docs/guides/safety)",
      },
    ],
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = conceptData[slug];
  return {
    title: concept?.title ?? "概念",
    description: concept ? `学习 AI Agent 开发中的 ${concept.title}` : "AI Agent 概念",
  };
}

export async function generateStaticParams() {
  return Object.keys(conceptData).map((slug) => ({ slug }));
}

export default async function ZhConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const concept = conceptData[slug];

  if (!concept) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-bold">概念未找到</h1>
        <p className="mt-4 text-gray-600">
          此概念页面即将推出。{" "}
          <a href="/zh/concepts" className="text-primary-600 underline">返回概念列表</a>
        </p>
      </div>
    );
  }

  const difficultyColor: Record<string, string> = {
    "入门": "bg-green-100 text-green-700",
    "中级": "bg-blue-100 text-blue-700",
    "高级": "bg-purple-100 text-purple-700",
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <a href="/zh/concepts" className="text-sm text-primary-600 hover:underline">← 返回概念列表</a>

      <div className="mt-4 flex items-center gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${difficultyColor[concept.difficulty] ?? "bg-gray-100 text-gray-700"}`}>
          {concept.difficulty}
        </span>
        <span className="text-sm text-gray-500">阶段 {concept.stage}</span>
      </div>

      <h1 className="mt-4 text-3xl font-bold">{concept.title}</h1>

      <div className="mt-8 space-y-8">
        {concept.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
            <div className="prose text-gray-700 leading-relaxed">
              {section.title === "代码示例" ? (
                <div className="mt-4 rounded-lg bg-gray-900 p-4 overflow-x-auto">
                  <pre className="text-sm text-gray-100">
                    <code>{section.content.replace(/```python\n?/g, "").replace(/```/g, "")}</code>
                  </pre>
                </div>
              ) : section.title === "延伸阅读" ? (
                <ul className="space-y-2">
                  {section.content.split("\n").filter((line) => line.startsWith("- ")).map((line, i) => {
                    const match = line.match(/\[(.+?)\]\((.+?)\)/);
                    if (match) {
                      return (
                        <li key={i}>
                          <a href={match[2]} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                            {match[1]}
                          </a>
                        </li>
                      );
                    }
                    return <li key={i}>{line.replace(/^- /, "")}</li>;
                  })}
                </ul>
              ) : section.title === "常见误解" ? (
                <div className="space-y-3">
                  {section.content.split(/\d+\.\s\*\*/).filter(Boolean).map((item, i) => {
                    const parts = item.split("**");
                    return (
                      <div key={i} className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                        <span className="font-semibold text-amber-800">⚠️ {parts[1]?.replace(/[:\s]+$/, "")}</span>
                        <p className="mt-1 text-sm text-amber-700">{parts[2]?.replace(/^[\s:—-]+/, "")}</p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                section.content.split("\n").map((paragraph, i) => (
                  <p key={i} className="mb-3">
                    {paragraph.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").split(/(<strong>.*?<\/strong>)/).map((part, j) =>
                      part.startsWith("<strong>") ? <strong key={j}>{part.replace(/<\/?strong>/g, "")}</strong> : part
                    )}
                  </p>
                ))
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex justify-between border-t border-gray-200 pt-6">
        <a href="/zh/concepts" className="text-primary-600 hover:underline">← 所有概念</a>
        <a href="/zh/practice" className="text-primary-600 hover:underline">去练习 →</a>
      </div>
    </div>
  );
}
