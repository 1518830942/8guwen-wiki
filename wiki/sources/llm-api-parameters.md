---
type: source
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 对接大模型的API哪些参数了解么？

## Metadata

- Raw source: `raw/对接大模型的API哪些参数了解么？.md`
- Source URL: <https://www.yuque.com/hollis666/mxa3dc/gi42i4ed7eh3aegc>
- Source tag: AI和大模型
- Ingested: 2026-05-07

## Summary

介绍 OpenAI 兼容接口常见参数，包括 base_url、api_key、model、messages、temperature、top_p、max_tokens、stream 等。

## Extracted Points

- base_url 用来指定模型服务器地址，不同框架可能拼接不同路径。
- api_key、model、messages 是常规必填字段。
- temperature 和 top_p 都影响随机性，通常不要同时大幅调整。
- max_tokens 控制输出长度，stream 用于流式输出改善交互体验。
- presence_penalty、frequency_penalty、seed、stop、n 等参数通常按需使用。

## Wiki Links

- Topic: [[topics/llm-application-development]]
- Concepts: [[concepts/llm-api-parameters]], [[concepts/streaming-response]]
- Question card: [[questions/llm-api-parameters]]
