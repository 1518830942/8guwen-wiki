---
title: "了解Spring AI吗，他都能干什么？"
source: "https://www.yuque.com/hollis666/mxa3dc/to8uvnk19z7tfhms"
author:
published:
created: 2026-05-07
description: "了解Spring AI吗，他都能干什么？"
tags:
  - "AI和大模型"
---
典型回答

Spring ai是Spring官方推出的ai应用开发框架，最近（2025年5月20）刚刚发布1.0版本，他的主要作用就是通过提供各种API的封装来降低用Java开发大模型应用的门槛。

与大型语言模型集成

Spring通过简单的配置快速集成 OpenAI、Azure OpenAI、HuggingFace、Ollama、Mistral、Google Gemini 等主流 LLM 服务。

ChatClient chatClient =...

ChatResponse response = chatClient.call("帮我写一个天气查询的API");

System.out.println(response.getResult().getOutput());

提供了ChatClient和ChatModel和大模型进行对话

ChatModel API 让应用开发者可以非常方便的与 AI 模型进行文本交互，它抽象了应用与模型交互的过程，包括使用

Prompt

作为输入，使用

ChatResponse

作为输出等。

@RestController

public class ChatModelController {

private final ChatModel chatModel;

public ChatModelController(ChatModel chatModel) {

this.chatModel = chatModel;

}

@RequestMapping("/chat")

public String chat(String input) {

ChatResponse response = chatModel.call(new Prompt(input));

return response.getResult().getOutput().getContent();

}

}

ChatClient

提供了与 AI 模型通信的 Fluent API，它支持同步和反应式（Reactive）编程模型。与

ChatModel

、

Message

、

ChatMemory

等原子 API 相比，更加灵活，代码更精简。

@RestController

public class ChatController {

private final ChatClient chatClient;

public ChatController(ChatClient.Builder builder) {

this.chatClient = builder.build();

}

@GetMapping("/chat")

public String chat(String input) {

return this.chatClient.prompt()

.user(input)

.call()

.content();

}

}

Prompt 模板支持

可以定义 prompt 模板，使用变量动态生成 prompt。使用类似 Spring Boot 配置和注入方式加载模板。

支持RAG

支持将文本向量化后存储到向量数据库（如 Redis, Pinecone, PostgreSQL with pgvector, Milvus 等）。可用于构建 RAG 应用，实现文档问答、知识库问答等。

支持对话记忆

支持基于chat memory的对话记忆，也就是不需要调用显示的记录每一轮的对话历史。

支持Function Calling[✅什么是Function Calling？](https://www.yuque.com/hollis666/mxa3dc/evlxyxnnbsnibpnn)

[

典型回答Function Calling都是一种让大模型会使用工具的方案。如果一个大模型不会用工具，那就只能是一个简单的对话机器人，并且只能根据以往训练的数据进行对话。如果你想让给大模型能够帮你联网查询、帮你操作本地文件、帮你调外部服务，都需要让他会用工具，而Function Call，MCP...

Java八股

](https://www.yuque.com/hollis666/mxa3dc/evlxyxnnbsnibpnn)

官方文档：

[

https://docs.spring.io/spring-ai/reference/api/tools.html

](https://docs.spring.io/spring-ai/reference/api/tools.html)

支持MCP

![](https://cdn.nlark.com/yuque/0/2025/jpeg/5378072/1747459303971-983ac315-7d56-456a-91fc-502a390257ac.jpeg?x-oss-process=image%2Fquality%2Cq_10) [![](https://cdn.nlark.com/yuque/0/2025/jpeg/5378072/1747459303971-983ac315-7d56-456a-91fc-502a390257ac.jpeg?x-oss-process=image%2Fquality%2Cq_10)

✅什么是MCP？

典型回答MCP和Function Calling一样，都是让大模型会用工具的一种手段。全称是Model Context Protocol，顾名思义，它是一种协议，只要每一个MCP Server（工具）都遵守这个协议，那么大模型就可以直接使用这些工具了，而不需要像function calling...

Java八股

](https://www.yuque.com/hollis666/mxa3dc/klg5hggdi82kc813)

官方文档：

[

https://docs.spring.io/spring-ai/reference/api/mcp/mcp-overview.html

](https://docs.spring.io/spring-ai/reference/api/mcp/mcp-overview.html)

1 人点赞

1