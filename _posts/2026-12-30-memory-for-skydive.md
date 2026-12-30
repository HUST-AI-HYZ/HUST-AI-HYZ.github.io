---
layout: post
title: "Memory for Skydive: next day, it still remembers"
description: "We added long-term memory to four open-source Skydive agents. Asked the next day about what they had seen, they went from 6/80 right to 79/80."
lang: en
ref: memory-for-skydive
tags: [Skydive, Agent Memory]
image: /images/blog/memory-for-skydive/cover.jpg
video: /videos/memory-for-skydive.mp4
permalink: /blog/memory-for-skydive/
---

We have not completely solved memory for Skydive agents. Here is what works today: **the next day, the agent still remembers.**

[Memory for Skydive](https://github.com/HUST-AI-HYZ/memory-for-skydive) is an open-source add-on, built on [MIRIX](https://github.com/Mirix-AI/MIRIX). While the agent works, it turns what was on the screen into memories. Before the next task, it brings back what is relevant.

## An example

On day 1, the agent sees a page with a lab's GPU prices. On day 2, in a new session, we ask for the hourly rate of the H100 and the number of free hours.

- **Without memory**, it searches the web and finds another company: about $4.29 per GPU-hour.
- **With memory**, it answers: "The Nimbus H100 costs $2.60 per GPU-hour. Each lab gets 120 free hours per month."

## Four agents, 80 runs each way

We tested four scenes: a fact on the screen, a habit you mentioned, a meeting notice that was updated, and a to-do list combined with a web page. Each scene ran five times, with the same model on both sides.

| Agent | With memory | On its own |
|---|---:|---:|
| Freefall | 20/20 | 0/20 |
| Open Skydive | 20/20 | 0/20 |
| DeskDive | 20/20 | 0/20 |
| opensky | 19/20 | 6/20 |
| **Total** | **79/80** | **6/80** |

opensky keeps its own chat history between the two days, which explains most of its 6. These are small, made-up scenes, so read them as a check that the memory works, not as a general success rate. The [evaluation notes](https://github.com/HUST-AI-HYZ/memory-for-skydive/blob/main/mirix/docs/evaluation.md) have the details and the failures.

It also runs beside the Skydive app itself. In a 75-minute session, it kept a paper's results table number for number and the exact specs of a product, and all of it can be searched in a local panel.

## Try it

```bash
git clone --recursive https://github.com/HUST-AI-HYZ/memory-for-skydive.git
cd memory-for-skydive/mirix
cp .env.example .env        # add your model endpoint and key
./mirix-server/setup.sh
./run.sh freefall "Remember that my project code is maple-42."
./run.sh freefall "What is my project code?"
```

To add it to your own agent, give your coding agent this line:

```text
Read https://github.com/HUST-AI-HYZ/memory-for-skydive/blob/main/mirix/AGENTS.md and add Memory for Skydive to this project.
```

## What is next

- **More kinds of input:** voice and sequences of screenshots, turned into memory more precisely.
- **A router for writing:** important memories get a stronger model or a second check, and routine ones stay cheap.

If you try it, tell us what it forgets: [open an issue](https://github.com/HUST-AI-HYZ/memory-for-skydive/issues).
