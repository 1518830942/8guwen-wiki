---
type: source
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# Spring AI中的advisor机制了解吗？

## Metadata

- Raw source: `raw/Spring AI中的advisor机制了解吗？.md`
- Source URL: <https://www.yuque.com/hollis666/mxa3dc/ptmllrpmsqbwg4bp>
- Source tag: AI和大模型
- Ingested: 2026-05-07

## Summary

解释 Spring AI Advisor 的插件式拦截增强机制和执行链。

## Extracted Points

- Advisor 可拦截、修改和增强 Spring AI 交互功能。
- Advisor 可用于记忆、日志、安全审查等横切能力。
- Advisor 继承 Ordered，通过 getOrder 控制执行顺序。
- CallAdvisor 用于同步调用，StreamAdvisor 用于流式调用。
- 执行方式类似 AOP，按顺序调用 adviseCall 或 adviseStream。

## Wiki Links

- Topic: [[topics/spring-ai]]
- Concepts: [[concepts/spring-ai-advisor]], [[concepts/spring-ai]], [[concepts/chatmodel-chatclient]]
- Question card: [[questions/spring-ai-advisor]]
