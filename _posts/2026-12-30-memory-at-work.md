---
layout: post
title: "Memory at Work: does memory help agents that use a computer?"
description: "Five memory systems watched the same desktop. The next day, an agent had to do the work with what they kept. The best one led to 53% of the right decisions."
lang: en
date: 2026-12-30 05:00:00 +0000
ref: memory-at-work
tags: [Agent Memory, Skydive, Benchmark]
authors: "Yuanzhe Hu (Georgia Tech), Yu Wang (UCSD)"
image: /images/blog/memory-at-work/film-cover.jpg
video: /videos/memory-at-work.mp4
permalink: /blog/memory-at-work/
---

[Code](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) · [Data and videos](https://huggingface.co/datasets/ai-hyz/mematwork) · Technical report coming soon

Agents such as Skydive can operate a computer live. To pick up tomorrow where you left off, they need to remember what was on the screen today. Can the memory systems that already exist do that?

We built a benchmark to find out: **Memory at Work**. We set up five workplaces, a museum, a school, a support desk, an animal clinic and a bookkeeper's desk, and recorded the screen while an agent worked there for a morning. Five memory systems see the same 8,701 screenshots and decide for themselves what to keep. The next day, another agent answers questions and finishes tasks with what they kept. What counts is what it leaves behind: files, mails and web records.

<div class="blog-keys"><div><b>53%</b><span>of the decisions in long tasks are right with the best system</span></div><div><b>64%</b><span>of the wrong decisions: the information was already stored</span></div><div><b>1–8 s</b><span>for one search, depending on the system</span></div></div>

## One task

On Thursday, a test page says that a printer stops after the third receipt. Later, a colleague adds a note in a ticket: it was her cable, the printer is fine. On Friday the agent has to fill in whether customers may buy it.

<figure><img src="/images/blog/memory-at-work/example.svg" alt="One task from the recording to the result"><figcaption>All five memories return the first report. Only three also return the correction, and only those three lead to the right answer.</figcaption></figure>

## How the five systems do

We kept only tasks that fail without a memory, so the scores say how much a memory helps on such tasks. MIRIX 2.0 runs with [our improved search](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark/systems/mirix), the other four mostly with their default settings. The last column, text only, is a reference without any memory system: it reads the text off the screenshots and searches it.

| | MemOS | Hindsight | MIRIX 2.0 | EverOS | Mem0 | Text only |
|---|---:|---:|---:|---:|---:|---:|
| Questions (542) | **72%** | 69% | 67% | 59% | 40% | 66% |
| Short tasks (92) | 63% | **67%** | 61% | 54% | 33% | 59% |
| Long tasks (29) | 48% | 45% | **53%** | 43% | 14% | 41% |
| One search | 6.7 s | 8.4 s | 1.1 s | **0.8 s** | 1.6 s | |

Long tasks are scored by their 195 single decisions. The first three systems each have their strengths and are very close overall. The order also changes from one workplace to the next:

<figure><img src="/images/blog/memory-at-work/scenes-results.svg" alt="Scores in the five workplaces"><figcaption>Scores in the five workplaces, means of three memories written by each system.</figcaption></figure>

## What we found

### Memory helps, but it is not reliable yet

With a memory, the agent finishes up to two thirds of the short tasks. Long tasks need several pieces of information at once and are much harder. Even the best system leads to only 53% of the right decisions.

### Finishing the whole job is the hard part

A long task counts as finished only if every decision in it is right. With the right notes, the agent finishes 94% of the long tasks. With the best of the five memories it finishes 13%, when the memory is searched once before the work starts.

In a new experiment, the agent may search its memory again while it works, and it is told so. Then the best rate is 32%, and a task costs no more than before. The mean of the five systems goes from 9% to 22%.

### The information is often there, it just does not come back

We went through 561 wrong decisions. In 64% of them, what the agent needed was already stored, but the search returned none or only part of it.

### A simple text search is hard to beat

Searching the text on the screenshots does better than two of the five systems and comes close to the other three. We have run it only once so far, but it sets the bar: turning a screen into a memory has to be more useful than searching the original.

### Memories fall behind the screen

On average, none of the five writes as fast as new screenshots arrive. What the agent saw five minutes ago can usually not be found yet.

## If you build agents

- **Choose with your own tasks.** Do not look at question scores alone, and measure how long a search takes.
- **Let the agent search while it works.** Do not search only once at the start, and tell the agent that it can look things up again.
- **Skip screenshots when the screen has not changed.** In our test this saved about 40% of the tokens, and question scores hardly moved.

## What is next

We built these five workplaces ourselves, and each lasts one morning. Next we want longer stretches of time, more kinds of environments and the screens of real people.

The [code](https://github.com/HUST-AI-HYZ/memory-for-skydive/tree/main/benchmark) and the [data](https://huggingface.co/datasets/ai-hyz/mematwork) are open, with videos of the five recordings, the memories of each system and all verdicts, so you can test your own memory. The technical report is coming soon.

## Citation

```bibtex
@misc{hu2026mematwork,
  title        = {Memory at Work: Benchmarking Memory Systems for Computer-Use Agents},
  author       = {Hu, Yuanzhe and Wang, Yu},
  year         = {2026},
  howpublished = {\url{https://hust-ai-hyz.github.io/blog/memory-at-work/}},
  note         = {Blog post}
}
```
