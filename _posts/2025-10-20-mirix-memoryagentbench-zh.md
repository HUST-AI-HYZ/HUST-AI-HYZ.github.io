---
layout: post
title: "在 MemoryAgentBench 上评测 MIRIX"
description: "介绍 MIRIX 记忆系统在更全面的 MemoryAgentBench 上的评测结果。"
lang: zh
date: 2025-10-20
ref: mirix-memoryagentbench
tags: [Agent Memory, MIRIX, Benchmark]
authors: "Yuanzhe Hu, Yu Wang"
image: /images/blog/mirix-memoryagentbench/cover.png
permalink: /blog/mirix-memoryagentbench/zh/
---

*摘要：本文介绍 MIRIX 记忆系统在 MemoryAgentBench 上的评测结果。结果显示，MIRIX 的多 agent 框架明显优于其他 RAG agent；而且和它们不同，换上更强的基座模型后，MIRIX 的成绩大幅提升，显示出很大的潜力。*

## AI agent 需要记忆

大语言模型从诞生起，就受限于最大上下文长度。虽然上下文窗口已经从早期的 2,048 token 扩展到今天的 100 万以上，但对许多真实应用仍然不够。100 万 token 大约只能装下十本长篇小说，往往装不下一个复杂的代码库，也装不下用户过去一个月的全部对话。而且，模型真正能有效处理的长度，常常远低于它标称的上限。

因此，给大模型和 AI agent 配上长期记忆，不只是锦上添花，而是必需的。对复杂的长时间任务，或者个人记忆助手这类应用，尤其如此。没有持久的记忆，agent 的信息会不断丢失，规划和决策的能力也就无从谈起。

MIRIX 这样的框架为记忆管理提供了一套可靠的方案。它把信息分成六类记忆：核心记忆、情景记忆、语义记忆、程序记忆、资源记忆和知识库，并用多 agent 框架来协调记忆的更新和检索，帮助 agent 大规模地保存、推理并准确取回各种长期的用户数据。

<figure><img src="/images/blog/mirix-memoryagentbench/memory-types.png" alt="MIRIX 的记忆类型" loading="lazy"><figcaption>图 1：MIRIX 的六类记忆</figcaption></figure>

## 记忆 agent 评测的演变

近几年出现了几个面向记忆 agent 的评测，并成为常用的标准。早期的代表是 LOCOMO，包含 10 段对话，平均每段 600 轮、26,000 token。但和今天 128K 到 1M 的上下文窗口相比，26,000 token 已经有些过时了。

后来的 LongMemEval 用合成的长对话来弥补这一点。不过它的输入主要是用户和大模型之间的历史对话，例如用户就个人生活问题征求建议。它的话题不够多样，评测维度不完整，交互方式也不够真实，因此难以全面评测记忆 agent。

最近出现了一个更全面的评测：MemoryAgentBench。它给 agent 的是一连串文本输入，模拟和用户的多轮交互；并借鉴记忆和认知科学的理论，定义了四种互补的能力：

1. **准确检索（AR）：**根据问题取出正确的片段。可以是单跳或多跳检索，只要相关信息能用一次查询取到。

2. **边用边学（TTL）：**在部署过程中学会新的行为或技能，不需要额外训练。

3. **长程理解（LRU）：**整合分散在很长上下文（不少于 10 万 token）里的信息，回答需要理解全文的问题。

4. **选择性遗忘（SF）：**遇到矛盾的证据时，修改、覆盖或删除以前存下的信息。

因为它足够全面，我们用它来评测 MIRIX。

<figure><img src="/images/blog/mirix-memoryagentbench/four-competencies.png" alt="四种能力" loading="lazy"><figcaption>图 2：评测记忆 agent 的四种能力：准确检索、边用边学、长程理解和选择性遗忘</figcaption></figure>

<figure><img src="/images/blog/mirix-memoryagentbench/datasets.png" alt="MemoryAgentBench 的数据集" loading="lazy"><figcaption>图 3：MemoryAgentBench 的数据集概览</figcaption></figure>

## 在 MemoryAgentBench 上的结果

我们在 MemoryAgentBench 的几个子任务上评测了 MIRIX，并和其他方法比较，包括长上下文 agent、RAG agent 和自主记忆 agent。其中 RAG agent 又分为简单 RAG、基于向量的 RAG 和结构增强的 RAG。

<figure><img src="/images/blog/mirix-memoryagentbench/results.png" alt="总成绩对比" loading="lazy"><figcaption>图 4：各类 agent 在 MemoryAgentBench 上的总成绩</figcaption></figure>

使用较新的基座模型 GPT-4.1-mini 时，MIRIX 在准确检索上得 63.0 分，在长程理解上得 40.5 分，四项总分 37.7。这些成绩显示，它明显领先同类的开源 RAG agent 和其他自主记忆 agent。

<figure><img src="/images/blog/mirix-memoryagentbench/backbones.png" alt="不同基座模型的对比" loading="lazy"><figcaption>图 5：换用不同基座模型后的成绩，MIRIX 随模型变强提升明显</figcaption></figure>

MemoryAgentBench 还比较了不同基座模型的影响。消融实验表明，对许多 RAG agent 来说，升级基座模型带来的提升并不明显。它们主要依赖检索机制，处理检索结果的模型一旦够强，再升级收益就有限了。

MIRIX 则不同。它基于多 agent 的记忆框架，用更强的模型来管理记忆，成绩会明显提升。随着更强、更高效的模型出现，MIRIX 有望继续进步。这也说明，自主记忆无论在性能还是实际应用上，都有很大的潜力。
