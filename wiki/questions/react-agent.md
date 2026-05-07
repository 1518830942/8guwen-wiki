---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# 什么是ReAct Agent

## Answer Card

- ReAct 是 Reasoning + Acting 的 Agent 模式，让模型按 Thought、Action、Observation 循环解决问题。 [[sources/react-agent]]
- 模型先思考下一步，决定调用工具或 Finish；应用侧执行工具并把结果作为 Observation 交回模型。 [[sources/react-agent]]
- 关键点是 Prompt 约束输出格式，以及代码把模型输出、工具执行和下一轮调用串起来。 [[sources/react-agent]]

## Follow-Ups

- Related concepts: [[concepts/react-agent]], [[concepts/tool-use]], [[concepts/function-calling]]
- Source note: [[sources/react-agent]]
