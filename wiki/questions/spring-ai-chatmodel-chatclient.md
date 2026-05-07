---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# SpringAI中ChatModel和ChatClient有啥区别？

## Answer Card

- ChatModel 是底层模型调用抽象，类似执行器，负责把请求发给具体模型并拿回响应。 [[sources/spring-ai-chatmodel-chatclient]]
- ChatClient 是基于 ChatModel 的高层 Fluent API，负责对话流、上下文、工具、结构化输出和 Advisor 等应用编排。 [[sources/spring-ai-chatmodel-chatclient]]
- 调用 ChatClient 时最终仍会委托内部 ChatModel 完成真正的模型调用。 [[sources/spring-ai-chatmodel-chatclient]]

## Follow-Ups

- Related concepts: [[concepts/chatmodel-chatclient]], [[concepts/spring-ai]], [[concepts/spring-ai-advisor]]
- Source note: [[sources/spring-ai-chatmodel-chatclient]]
