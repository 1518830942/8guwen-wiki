---
type: source
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 什么是Function Calling？

## Metadata

- Raw source: `raw/什么是Function Calling？.md`
- Source URL: <https://www.yuque.com/hollis666/mxa3dc/evlxyxnnbsnibpnn>
- Source tag: AI和大模型
- Ingested: 2026-05-07

## Summary

说明 Function Calling 的工具定义方式和模型-应用端协作流程。

## Extracted Points

- Function Calling 是让大模型使用工具的方案。
- 应用侧先用结构化 JSON 描述工具名称、用途和参数 schema。
- 模型只选择工具并给出参数，不直接执行工具。
- 应用端执行工具后，把工具结果再发给模型生成最终响应。

## Wiki Links

- Topic: [[topics/llm-application-development]]
- Concepts: [[concepts/function-calling]], [[concepts/tool-use]]
- Question card: [[questions/function-calling]]
