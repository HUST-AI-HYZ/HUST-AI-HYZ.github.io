---
layout: post
title: "Memory at Work：操作电脑的 agent，记忆真的派得上用场吗？"
description: "五个记忆系统看同一批桌面截图，第二天由另一个 agent 靠它们记下的东西干活。最好的系统，也只让它做对 53% 的决定。"
lang: zh
date: 2026-12-30 05:00:00 +0000
ref: memory-at-work
tags: [Agent Memory, Skydive, Benchmark]
authors: "Yuanzhe Hu（Georgia Tech），Yu Wang（UCSD）"
image: /images/blog/memory-at-work/film-cover.jpg
video: /videos/memory-at-work.mp4
permalink: /blog/memory-at-work/zh/
---

[代码](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) · [数据和视频](https://huggingface.co/datasets/ai-hyz/mematwork) · 技术报告即将发布

Skydive 这类 agent 已经能实时操作电脑。可要让它明天接着帮你，它得记得今天屏幕上出现过什么。现有的记忆系统，做得到吗？

为了回答这个问题，我们做了一个评测：**Memory at Work**。我们搭了五个工作场景：博物馆、学校、客服、宠物医院和记账，在每个场景里录下一个 agent 工作一上午的屏幕。五个记忆系统看同样的 8,701 张截图，自己决定记什么。第二天，另一个 agent 靠它们记下的东西回答问题、完成任务。做没做成，看的是它最后留下的文件、邮件和网页记录。

<div class="blog-keys"><div><b>53%</b><span>长任务里，最好的系统让 agent 做对的决定</span></div><div><b>64%</b><span>做错的决定里，需要的内容其实已经存着</span></div><div><b>1–8 秒</b><span>五家查一次记忆要花的时间</span></div></div>

## 先看一件任务

星期四，测试记录页上写着：某款打印机打到第三张收据就停。后来同事在工单里补了一句：是她的线坏了，打印机没问题。星期五，agent 要在表里填这款打印机能不能买。

<figure><img src="/images/blog/memory-at-work/example-zh.svg" alt="一件任务，从录屏到结果"><figcaption>五家都找出了最初的说法，只有三家同时找出了更正，也只有这三家让 agent 填对了。</figcaption></figure>

## 五家的成绩

我们只留下没有记忆就做不成的任务，所以下面的分数，说的是记忆在这类任务上能帮多少。MIRIX 2.0 的检索[由我们改进过](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark/systems/mirix)，另外四家基本用默认设置。最后一列“文字搜索”不用任何记忆系统，只识别截图里的文字再搜，作为参照。

| | MemOS | Hindsight | MIRIX 2.0 | EverOS | Mem0 | 文字搜索 |
|---|---:|---:|---:|---:|---:|---:|
| 问答（542 题） | **72%** | 69% | 67% | 59% | 40% | 66% |
| 短任务（92 件） | 63% | **67%** | 61% | 54% | 33% | 59% |
| 长任务（29 件） | 48% | 45% | **53%** | 43% | 14% | 41% |
| 查一次要多久 | 6.7 秒 | 8.4 秒 | 1.1 秒 | **0.8 秒** | 1.6 秒 | |

长任务按里面的 195 个决定逐个计分。前三家各有所长，总体非常接近。换一个工作场景，先后还会变：

<figure><img src="/images/blog/memory-at-work/scenes-results-zh.svg" alt="五个场景的成绩"><figcaption>五个场景的成绩，每家各写三遍记忆后取平均。</figcaption></figure>

## 我们发现了什么

### 记忆有用，但还不可靠

有了记忆，agent 最多能完成三分之二的短任务。长任务一次要用到好几条信息，难得多，最好的系统也只让它做对 53% 的决定。

### 难的是把整件事做完

一件长任务，每个决定都对才算做完。拿到正确笔记时，agent 能做完 94% 的长任务。用五家里最好的记忆，如果只在开工前查一次，只能做完 13%。

我们又做了一组新实验：干活途中也可以再查记忆，并且明白告诉 agent 可以查。这时最好的能做完 32%，每件任务的花费也没有增加。五家平均从 9% 提高到 22%。

### 东西往往记下来了，只是没找出来

我们逐个看了 561 个做错的决定。其中 64%，需要的内容已经存着，却没有搜出来，或只搜出一部分。

### 简单的文字搜索，不容易超过

只搜截图里的文字，成绩就超过五家里的两家，离另外三家也不远。这一项目前只跑了一遍，但它提醒我们：把屏幕整理成记忆，得比直接搜原文更有用才行。

### 记忆跟不上屏幕

五家写入的速度，平均都赶不上新截图到来的速度。agent 五分钟前刚看到的事，多半还查不到。

## 如果你在做 agent

- **用自己的任务来选。**不要只看问答分数，也要量一量查一次记忆要多久。
- **让 agent 边干边查。**不要只在开头搜一次，还要告诉 agent，干活途中可以再查。
- **画面没变就少送截图。**我们试下来，token 省了四成左右，问答成绩几乎没变。

## 接下来

现在的五个场景都是我们搭的，每个只有一个上午。下一步，我们想加入更长的时间、更多样的环境和真人的屏幕。

[代码](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark)和[数据](https://huggingface.co/datasets/ai-hyz/mematwork)都已经公开，数据里有五段完整的录屏视频、各家写下的记忆和全部判分，欢迎拿自己的记忆系统来测。技术报告即将发布。

## 引用

```bibtex
@misc{hu2026mematwork,
  title        = {Memory at Work: Benchmarking Memory Systems for Computer-Use Agents},
  author       = {Hu, Yuanzhe and Wang, Yu},
  year         = {2026},
  howpublished = {\url{https://hust-ai-hyz.github.io/blog/memory-at-work/}},
  note         = {Blog post}
}
```
