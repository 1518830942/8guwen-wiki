---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# Spring AI中的advisor机制了解吗？

## Answer Card

- Advisor 可以理解为 Spring AI ChatClient 调用链上的插件/AOP 拦截器。 [[sources/spring-ai-advisor]]
- 它可以在模型调用前后做记忆、日志、安全审查、请求增强和响应处理。 [[sources/spring-ai-advisor]]
- 同步调用走 CallAdvisor，流式调用走 StreamAdvisor，多个 Advisor 通过 Ordered 的 getOrder 控制执行顺序。 [[sources/spring-ai-advisor]]

## Follow-Ups

- Related concepts: [[concepts/spring-ai-advisor]], [[concepts/spring-ai]], [[concepts/chatmodel-chatclient]]
- Source note: [[sources/spring-ai-advisor]]
