---
type: source
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# SpringAI中ChatModel和ChatClient有啥区别？

## Metadata

- Raw source: `raw/SpringAI中ChatModel和ChatClient有啥区别？.md`
- Source URL: <https://www.yuque.com/hollis666/mxa3dc/ofxtrtihtyrdluly>
- Source tag: AI和大模型
- Ingested: 2026-05-07

## Summary

区分 Spring AI 中 ChatModel 和 ChatClient 的抽象层级和职责。

## Extracted Points

- ChatModel 是底层驱动能力，直接与模型提供商通信并处理请求响应。
- ChatClient 建立在 ChatModel 之上，提供 Fluent API 和高层编排能力。
- ChatClient 支持记忆管理、工具调用、结构化输出、可观测性和 Advisor 扩展。
- ChatClient 最终会委托内部 ChatModel 执行真正的模型调用。

## Wiki Links

- Topic: [[topics/spring-ai]]
- Concepts: [[concepts/chatmodel-chatclient]], [[concepts/spring-ai]], [[concepts/spring-ai-advisor]]
- Question card: [[questions/spring-ai-chatmodel-chatclient]]
