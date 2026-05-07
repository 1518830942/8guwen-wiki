---
type: question
status: active
created: 2026-05-07
updated: 2026-05-07
source_count: 1
---

# DeepSeek为什么训练成本低？

## Answer Card

- 可以从架构、算法、精度和工程优化四层回答。 [[sources/deepseek-training-cost]]
- 架构上用 MoE 和动态路由，只激活部分专家参数；算法上用 GRPO 降低训练开销。 [[sources/deepseek-training-cost]]
- 工程上使用 FP8 混合精度和 PTX 底层优化，提高显存和 GPU 利用效率。 [[sources/deepseek-training-cost]]

## Follow-Ups

- Related concepts: [[concepts/deepseek-efficiency]], [[concepts/moe]], [[concepts/grpo]], [[concepts/fp8-training]]
- Source note: [[sources/deepseek-training-cost]]
