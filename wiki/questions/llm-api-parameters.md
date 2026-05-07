---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 对接大模型的API哪些参数了解么？

## Answer Card

- 先讲必填项：api_key 负责鉴权，model 指定模型，messages 承载 system/user/assistant 对话。 [[sources/llm-api-parameters]]
- 再讲常用控制项：base_url 指向服务端，temperature/top_p 控制随机性，max_tokens 控制长度，stream 支持流式输出。 [[sources/llm-api-parameters]]
- 最后补充 penalty、stop、seed、n 等高级参数一般按场景谨慎使用。 [[sources/llm-api-parameters]]

## Follow-Ups

- Related concepts: [[concepts/llm-api-parameters]], [[concepts/streaming-response]]
- Source note: [[sources/llm-api-parameters]]
