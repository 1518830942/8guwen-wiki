---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 什么是Function Calling？

## Answer Card

- Function Calling 是通过结构化方式把工具定义给模型，让模型在需要时选择工具并生成参数。 [[sources/function-calling]]
- 工具定义通常包含 name、description 和 parameters 的 JSON Schema。 [[sources/function-calling]]
- 模型不真正执行工具，应用代码负责执行函数，再把结果传回模型生成最终回答。 [[sources/function-calling]]

## Follow-Ups

- Related concepts: [[concepts/function-calling]], [[concepts/tool-use]]
- Source note: [[sources/function-calling]]
