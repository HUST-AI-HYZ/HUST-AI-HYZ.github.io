---
layout: post
title: "Memory for Skydive：第二天，它还记得"
description: "我们给四个开源 Skydive agent 加上了长期记忆。第二天问它们前一天看到过什么，答对的次数从 6/80 变成 79/80。"
lang: zh
ref: memory-for-skydive
tags: [Skydive, Agent Memory]
image: /images/blog/memory-for-skydive/cover.jpg
poster: /images/blog/memory-for-skydive/cover-zh.jpg
video: /videos/memory-for-skydive-zh.mp4
permalink: /blog/memory-for-skydive/zh/
---

Skydive agent 的记忆，我们还没有完全解决。但有一件事已经做到了：**第二天，它还记得。**

[Memory for Skydive](https://github.com/HUST-AI-HYZ/memory-for-skydive) 是一个开源插件，底层是 [MIRIX](https://github.com/Mirix-AI/MIRIX)。agent 干活时，它把屏幕上出现过的内容写成记忆；下一次任务开始前，再把相关的内容找出来。

## 一个例子

第一天，agent 看到一个实验室的 GPU 价格页。第二天开一个新会话，问它 H100 每小时多少钱、有多少免费时长。

- **没有记忆：**它去网上搜，搜到了另一家公司的价格，每 GPU 小时约 4.29 美元。
- **有记忆：**它回答：“Nimbus 的 H100 每 GPU 小时 2.60 美元，每个实验室每月有 120 小时免费。”

## 四个 agent，两边各跑 80 次

我们测了四种场景：屏幕上出现过的一个事实、你提过的一个习惯、一条后来改过的会议通知、一份待办清单加一个网页。每种场景跑五次，两边用同一个模型。

| Agent | 有记忆 | 原版 |
|---|---:|---:|
| Freefall | 20/20 | 0/20 |
| Open Skydive | 20/20 | 0/20 |
| DeskDive | 20/20 | 0/20 |
| opensky | 19/20 | 6/20 |
| **合计** | **79/80** | **6/80** |

opensky 自己会保留两天之间的对话记录，它原版做对的 6 次大多来自这里。这些场景很小，也是我们设计的，只能说明记忆确实起了作用，不代表平时的成功率。细节和失败的情况都写在[评测说明](https://github.com/HUST-AI-HYZ/memory-for-skydive/blob/main/mirix/docs/evaluation.md)里。

它也可以在 Skydive 应用旁边运行。在一段 75 分钟的使用里，它记住了一篇论文结果表里的每个数字，还有一件商品的具体参数，这些都能在本地面板里搜到。

## 试一下

```bash
git clone --recursive https://github.com/HUST-AI-HYZ/memory-for-skydive.git
cd memory-for-skydive/mirix
cp .env.example .env        # 填上你的模型地址和 key
./mirix-server/setup.sh
./run.sh freefall "Remember that my project code is maple-42."
./run.sh freefall "What is my project code?"
```

想接到自己的 agent 上，把这句话交给你的编程 agent 就行：

```text
Read https://github.com/HUST-AI-HYZ/memory-for-skydive/blob/main/mirix/AGENTS.md and add Memory for Skydive to this project.
```

## 接下来

- **更多种输入：**语音和连续的截图，更准确地变成记忆。
- **写入时分轻重：**重要的记忆用更强的模型写，或者再核对一遍；日常的保持便宜。

欢迎试用。它忘了什么，请[提一个 issue](https://github.com/HUST-AI-HYZ/memory-for-skydive/issues) 告诉我们。
