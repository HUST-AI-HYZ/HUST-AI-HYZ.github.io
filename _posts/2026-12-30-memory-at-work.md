---
layout: post
title: "Memory at Work: does memory help agents that use a computer?"
description: "Five memory systems watched the same desktop. The next day, an agent had to do the work with what they kept. The best one led to 53% of the right decisions."
lang: en
date: 2026-12-30 05:00:00 +0000
ref: memory-at-work
tags: [Agent Memory, Skydive, Benchmark]
authors: "Yuanzhe Hu (Georgia Tech), Yu Wang (UCSD)"
image: /images/blog/memory-at-work/cover.png
permalink: /blog/memory-at-work/
---

Agents such as Skydive can operate a computer live. To help you again tomorrow, they need to remember what was on the screen today. Can the memory systems that already exist do that?

We built a benchmark to find out: **Memory at Work**. Five memory systems watch the same recorded mornings of desktop work, 8,701 screenshots in all. The next day, another agent has to answer questions and finish real tasks with what they kept. We check the files, mails and web pages it leaves behind, not what it says.

## One task

![One task from the recording to the result](/images/blog/memory-at-work/example.svg)

On Thursday, a test page says that a printer stops after the third receipt. Later, a colleague adds a note in a ticket: it was her cable, the printer is fine. On Friday the agent has to fill in whether customers may buy it. All five memories return the first report. Only three also return the correction, and only those three lead to the right answer.

## What we found

| | MemOS | Hindsight | MIRIX | EverOS | Mem0 | Text only |
|---|---:|---:|---:|---:|---:|---:|
| Questions (542) | 72% | 69% | 67% | 59% | 40% | 66% |
| Short tasks (92) | 63% | 67% | 61% | 54% | 33% | 59% |
| Long tasks (29) | 48% | 45% | 53% | 43% | 14% | 41% |
| One search | 6.7 s | 8.4 s | 1.1 s | 0.8 s | 1.6 s | |

For long tasks, the table counts how many of the 195 single decisions are right. The order of the systems also changes from one workplace to the next:

![Scores in the five scenes](/images/blog/memory-at-work/scenes-results.svg)

**1. Memory helps, but it is not reliable yet.** We kept only tasks that fail without a memory. With one, the agent finishes up to two thirds of the short ones. In long tasks, which need several pieces of information at once, even the best system leads to only 53% of the right decisions.

**2. The information is often there, it just does not come back.** We went through 561 wrong decisions. In 64% of them, what the agent needed was already stored, but the search returned none or only part of it.

**3. A simple text search is hard to beat.** The last column only reads the text off the screenshots and searches it, with no memory system at all. It does better than two of the five systems and comes close to the other three. We ran it only once.

**4. Memories fall behind the screen.** On average, none of the five writes as fast as new screenshots arrive. What the agent saw five minutes ago can usually not be found yet.

## If you build agents

- Do not choose a memory by question accuracy alone. Try it on your own tasks and measure how long a search takes.
- For a long task, do not search once with the whole request. Search for each decision, and give the results more room.
- Skip screenshots when the screen has not changed. In our test this saved about 40% of the tokens, and question scores hardly moved.

## What this does not show

The five workplaces are made up, last one morning each, and are played by an agent. MIRIX runs with [our improved search](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark/systems/mirix), and the other four mostly with their default settings. The first three systems are too close to rank.

The [code](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) is open, so you can test your own memory. **The technical report, with all results and examples of every task, and the data are coming soon.**
