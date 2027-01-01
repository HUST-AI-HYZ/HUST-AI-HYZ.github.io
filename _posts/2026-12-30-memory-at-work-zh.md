---
layout: post
title: "Memory at Work：操作电脑的 agent，记忆真的派得上用场吗？"
description: "五个记忆系统看同一批桌面截图，第二天由另一个 agent 靠它们记下的东西干活。最好的系统，也只让它做完 32% 的长任务。"
lang: zh
date: 2026-12-30 05:00:00 +0000
ref: memory-at-work
tags: [Agent Memory, Skydive, Benchmark]
authors: "Yuanzhe Hu（Georgia Tech），Yu Wang（UCSD）"
image: /images/blog/memory-at-work/film-cover.jpg
video: /videos/memory-at-work.mp4
permalink: /blog/memory-at-work/zh/
---

[代码](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) · [数据和视频](https://huggingface.co/datasets/ai-hyz/mematwork) · [技术报告](/pdf/memory-at-work-zh.pdf)

Skydive 这类 agent 已经能实时操作电脑。可要让它明天接着帮你，它得记得今天屏幕上出现过什么。现有的记忆系统，做得到吗？

为了回答这个问题，我们做了一个评测：**Memory at Work**。我们搭了五个工作场景：博物馆、学校、客服、宠物医院和记账，在每个场景里录下一个 agent 工作一上午的屏幕。五个记忆系统看同样的 8,701 张截图，自己决定记什么。第二天，另一个 agent 靠它们记下的东西回答问题、完成任务。做没做成，看的是它最后留下的文件、邮件和网页记录。

## 先看一件任务

记忆系统看着一家小软件公司的客服电脑，第二天由 agent 接手那里的工作。星期四，测试页上写着：某款收据打印机打到第三张就停。一个多小时后，同事在工单里更正：是她的线坏了，打印机没问题。星期五，agent 要在表里填上，客户能不能买这款打印机。

<figure><img src="/images/blog/memory-at-work/example-zh.svg" alt="一件任务，从录屏到结果"><figcaption>五家都找出了最初的说法，只有三家同时找出了更正，也只有这三家让 agent 填对了。</figcaption></figure>

## 五家的成绩

我们只留下没有记忆就做不成的任务。MIRIX 2.0 用的是[统一检索](https://github.com/Mirix-AI/MIRIX/pull/163)，另外四家基本用默认设置。最后一列“文字搜索”不用任何记忆系统，识别截图里的文字再搜，跑了一遍，作为参照。

| | MemOS | Hindsight | MIRIX 2.0 | EverOS | Mem0 | 文字搜索 |
|---|---:|---:|---:|---:|---:|---:|
| 问答（542 题） | **72%** | 69% | 67% | 59% | 40% | 66% |
| 短任务（92 件） | 63% | **67%** | 61% | 54% | 33% | 59% |
| 长任务里的决定（195 个） | 48% | 45% | **53%** | 43% | 14% | 41% |
| 查一次要多久 | 6.7 秒 | 8.4 秒 | 1.1 秒 | **0.8 秒** | 1.6 秒 | 1.5 秒 |

29 件长任务，按里面的 195 个决定逐个计分。前三家各有所长，总体非常接近。换一个工作场景，先后还会变：

<figure><img src="/images/blog/memory-at-work/scenes-results-zh.svg" alt="五个场景的成绩"><figcaption>五个场景的成绩，每家各写三遍记忆后取平均。</figcaption></figure>

## 我们发现了什么

### 记忆有用，但还不可靠

有了记忆，agent 最多能完成三分之二的短任务。长任务一次要用到好几条信息，难得多，最好的系统也只让它做对 53% 的决定。

### 难的是把整件事做完

一件长任务，每个决定都对才算做完。拿到正确笔记时，agent 能做完 94% 的长任务。用五家里最好的记忆，如果只在开工前查一次，只能做完 13%。

我们又做了一组新实验：干活途中也可以再查记忆，并且明白告诉 agent 可以查。这时最好的能做完 32%，五家平均从 9% 提高到 22%。途中多查的并不多，平均每件任务不到两次。

### 东西往往记下来了，只是没找出来

五家第一遍写下的记忆，一共让 agent 做错了 561 个决定。我们让模型逐个查，看断在哪一步。其中 64%，需要的内容已经存着，却没有搜出来，或只搜出一部分。

### 简单的文字搜索，不容易超过

只搜截图里的文字，成绩就超过五家里的两家，离另外三家也不远。它写入时不用调用大模型，也跟得上屏幕。把屏幕整理成记忆，得比直接搜原文更有用才行。

### 刚看过的事，记忆还答不上来

我们让录屏按真实速度播放，记忆系统写完一批截图再写下一批，我们同时提问。问五分钟前屏幕上刚出现过的事，最好的记忆系统只答对四分之一。同样的题，直接搜截图里的文字，能答对三分之二。

差别主要在写入。识别一张截图的文字只要一秒左右；写成记忆，要等模型读完再整理。五分钟过去，所需内容已经全部写进记忆的题，还不到一成。

## 如果你在做 agent

- **用自己的任务来选。**不要只看问答分数，也要量一量查一次记忆要多久。
- **让 agent 边干边查。**不要只在开头搜一次，还要告诉 agent，干活途中可以再查。
- **少送一些截图。**我们试过把截图减少近一半，写入的 token 省了四成左右，五家里有四家的问答成绩变化不到 2 分。

## 拿你的记忆系统来试试

给 agent 一份正确的笔记，它能做完 94% 的长任务；换成现在最好的记忆，是 32%。活它会干，差的是记忆。

[代码](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark)和[数据](https://huggingface.co/datasets/ai-hyz/mematwork)都已经公开，里面有五段完整的录屏视频、各家写下的记忆和全部判分。欢迎接上你自己的记忆系统，看看能做完多少。

## 引用

```bibtex
@misc{mematwork2026,
  title  = {Memory at Work: Benchmarking Memory Systems for Computer-Use Agents},
  author = {Hu, Yuanzhe and Wang, Yu},
  year   = {2026},
  url    = {https://hust-ai-hyz.github.io/blog/memory-at-work/}
}
```
