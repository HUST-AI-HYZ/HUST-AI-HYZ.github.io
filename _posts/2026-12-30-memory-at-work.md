---
layout: post
title: "Memory at Work: does memory help agents that use a computer?"
description: "Five memory systems watched the same desktop. The next day, an agent had to do the work with what they kept. Even with the best one, it finished only 32% of the long tasks."
lang: en
date: 2026-12-30 05:00:00 +0000
ref: memory-at-work
tags: [Agent Memory, Skydive, Benchmark]
authors: "Yuanzhe Hu (Georgia Tech), Yu Wang (UCSD)"
image: /images/blog/memory-at-work/film-cover.jpg
video: /videos/memory-at-work.mp4
permalink: /blog/memory-at-work/
---

[Code](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) · [Data and videos](https://huggingface.co/datasets/ai-hyz/mematwork) · [Technical report](/pdf/memory-at-work.pdf)

Agents such as Skydive can operate a computer live. To pick up tomorrow where you left off, they need to remember what was on the screen today. Can the memory systems that already exist do that?

We built a benchmark to find out: **Memory at Work**. We set up five workplaces, a museum, a school, a support desk, an animal clinic and a bookkeeper's desk, and recorded the screen while an agent worked there for a morning. Five memory systems see the same 8,701 screenshots and decide for themselves what to keep. The next day, another agent answers questions and finishes tasks with what they kept. What counts is what it leaves behind: files, mails and web records.

## One task

The memory systems watch the support desk computer of a small software company, and the next day an agent takes over the work there. On Thursday, a test page says that a receipt printer stops after the third receipt. Over an hour later, a colleague corrects this in a ticket: it was her cable, the printer is fine. On Friday the agent has to fill in whether customers may buy it.

<figure><img src="/images/blog/memory-at-work/example.svg" alt="One task from the recording to the result"><figcaption>All five memories return the first report. Only three also return the correction, and only those three lead to the right answer.</figcaption></figure>

## How the five systems do

We kept only tasks that fail without a memory. MIRIX 2.0 runs with [unified search](https://github.com/Mirix-AI/MIRIX/pull/163), the other four mostly with their default settings. The last column, text only, is a reference without any memory system: it reads the text off the screenshots and searches it, in one run.

| | MemOS | Hindsight | MIRIX 2.0 | EverOS | Mem0 | Text only |
|---|---:|---:|---:|---:|---:|---:|
| Questions (542) | **72%** | 69% | 67% | 59% | 40% | 66% |
| Short tasks (92) | 63% | **67%** | 61% | 54% | 33% | 59% |
| Decisions in long tasks (195) | 48% | 45% | **53%** | 43% | 14% | 41% |
| One search | 6.7 s | 8.4 s | 1.1 s | **0.8 s** | 1.6 s | 1.5 s |

The 29 long tasks are scored by their 195 single decisions. The first three systems each have their strengths and are very close overall. The order also changes from one workplace to the next:

<figure><img src="/images/blog/memory-at-work/scenes-results.svg" alt="Scores in the five workplaces"><figcaption>Scores in the five workplaces, means of three memories written by each system.</figcaption></figure>

## What we found

### Memory helps, but it is not reliable yet

With a memory, the agent finishes up to two thirds of the short tasks. Long tasks need several pieces of information at once and are much harder. Even the best system leads to only 53% of the right decisions.

### Finishing the whole job is the hard part

A long task counts as finished only if every decision in it is right. With the right notes, the agent finishes 94% of the long tasks. With the best of the five memories it finishes 13%, when the memory is searched once before the work starts.

In a new experiment, the agent may search its memory again while it works, and it is told so. Then the best rate is 32%, and the mean of the five systems goes from 9% to 22%. It takes few extra searches, fewer than two per task on average.

### The information is often there, it just does not come back

With the first memory written by each system, 561 decisions went wrong in all, and we had a model check where each one broke. In 64% of them, what the agent needed was already stored, but the search returned none or only part of it.

### A simple text search is hard to beat

Searching the text on the screenshots does better than two of the five systems and comes close to the other three. Its writing calls no language model and keeps up with the screen. Turning a screen into a memory has to be more useful than searching the original.

### Ask about what just happened, and memory has no answer yet

We played the recordings at real speed. Each memory system wrote one batch of screenshots after the other, and we asked questions meanwhile. Asked about something that was on the screen five minutes ago, the best memory system answers a quarter of the questions. Plain search in the screenshot text answers two thirds of the same questions.

The gap comes mainly from writing. Reading the text off a screenshot takes about one second. Turning it into a memory means waiting for a model to read and organize it. After five minutes, fewer than one in ten questions have everything they need in the memory.

## If you build agents

- **Choose with your own tasks.** Do not look at question scores alone, and measure how long a search takes.
- **Let the agent search while it works.** Do not search only once at the start, and tell the agent that it can look things up again.
- **Send fewer screenshots.** When we cut them by nearly half, writing took about 40% fewer tokens, and the question scores of four of the five systems changed by less than 2 points.

## Try your own memory system

Give the agent the right notes, and it finishes 94% of the long tasks. Give it the best memory we tested, and it finishes 32%. The agent can do the work. What it lacks is the memory.

The [code](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) and the [data](https://huggingface.co/datasets/ai-hyz/mematwork) are open, with videos of the five recordings, the memories of each system and all verdicts. Plug in your own memory system and see how much it gets done.

## Citation

```bibtex
@misc{mematwork2026,
  title  = {Memory at Work: Benchmarking Memory Systems for Computer-Use Agents},
  author = {Hu, Yuanzhe and Wang, Yu},
  year   = {2026},
  url    = {https://hust-ai-hyz.github.io/blog/memory-at-work/}
}
```
