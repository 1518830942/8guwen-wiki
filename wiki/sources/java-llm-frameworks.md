---
type: source
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 在Java项目中集成大模型，用什么框架？

## Metadata

- Raw source: `raw/在Java项目中集成大模型，用什么框架？.md`
- Source URL: <https://www.yuque.com/hollis666/mxa3dc/vmwh69ou77uyrmwo>
- Source tag: AI和大模型
- Ingested: 2026-05-07

## Summary

比较 Java 集成 LLM 的几种框架选择和适用场景。

## Extracted Points

- 选择包括直接调用 API、Spring AI、LangChain4j、Spring AI Alibaba 和 agentscope-java。
- 直接调用 API 不推荐，因为记忆、工具调用、RAG 等都要自建。
- Spring AI 适合已有 Spring Boot 项目中的基础 LLM 调用。
- LangChain4j 在 RAG 方面支持更完整，适合非 Spring 或快速原型。
- Spring AI Alibaba 和 agentscope-java 更适合 Agent、多智能体和企业级编排。

## Wiki Links

- Topic: [[topics/spring-ai]]
- Concepts: [[concepts/java-llm-frameworks]], [[concepts/spring-ai]], [[concepts/rag]], [[concepts/ai-agent]]
- Question card: [[questions/java-llm-frameworks]]
