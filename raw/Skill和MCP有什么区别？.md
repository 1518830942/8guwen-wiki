---
title: "Skill和MCP有什么区别？"
source: "https://www.yuque.com/hollis666/mxa3dc/nmq083h7agg769b8"
author:
published:
created: 2026-05-07
description: "Skill和MCP有什么区别？"
tags:
  - "AI和大模型"
---
典型回答

![](https://cdn.nlark.com/yuque/0/2025/jpeg/5378072/1747459303971-983ac315-7d56-456a-91fc-502a390257ac.jpeg?x-oss-process=image%2Fquality%2Cq_10) [![](https://cdn.nlark.com/yuque/0/2025/jpeg/5378072/1747459303971-983ac315-7d56-456a-91fc-502a390257ac.jpeg?x-oss-process=image%2Fquality%2Cq_10)

✅什么是MCP？

典型回答MCP和Function Calling一样，都是让大模型会用工具的一种手段。全称是Model Context Protocol，顾名思义，它是一种协议，只要每一个MCP Server（工具）都遵守这个协议，那么大模型就可以直接使用这些工具了，而不需要像function calling...

Java八股

](https://www.yuque.com/hollis666/mxa3dc/klg5hggdi82kc813)

![](https://cdn.nlark.com/yuque/0/2026/jpeg/38485174/1768111887979-ced71d90-fc1e-4986-9039-0ce5b3bcde6b.jpeg?x-oss-process=image%2Fquality%2Cq_10) [![](https://cdn.nlark.com/yuque/0/2026/jpeg/38485174/1768111887979-ced71d90-fc1e-4986-9039-0ce5b3bcde6b.jpeg?x-oss-process=image%2Fquality%2Cq_10)

✅什么是Agent Skill？

典型回答Agent Skill是Anthropic 这个公司推出的一种新的范式，解决的是Agent上下文太长的问题，其实也是上下文工程的一种典型实现。我们来做个比喻，Agent就像一个酒店的大厨，而MCP、Function Call这些就像是后厨的锅碗瓢盆、葱姜蒜等这些工具和食材，随着我们对厨...

Java八股

](https://www.yuque.com/hollis666/mxa3dc/vs5mhn65t55d50gx)

MCP是由Anthropic推出的开源标准协议，用于统一大模型与外部数据源、工具之间的连接方式。它解决了“数据孤岛”和“接口碎片化”问题。就像USB-C接口统一了充电标准一样，MCP让Agent可以通过统一的协议访问数据库、文件系统、API或其他AI服务，而无需为每个工具编写特定的适配代码。

MCP是工具和Agent之间的协议，通过MCP，我们可以方便的引入外部工具，所以，Agent中引入的MCP可以认为一套工具箱。

而这些工具具体怎么用，该先用哪个，再用哪个，是需要考Skill来帮我们搞定的。

Skill是封装了特定任务执行逻辑、Prompt工程、知识库和执行脚本的标准化模块。Anthropic在2025年将其确立为开放标准，旨在让AI像人类学习技能一样扩展能力。

一个Agent可以挂载多个Skills，从而具备多面手的能力。Skill文件（如

SKILL.md

）通常包含任务描述、输入输出规范、参考知识和执行步骤。

总结下，Agent就是干活的人，MCP就是你能用的那些工具，Skill就是告诉你这活该怎么干、

1 人点赞

1