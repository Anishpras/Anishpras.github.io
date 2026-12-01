---
title: "Anthropic Delays Its Next Claude Model. Plan Around the Wait"
description: "Anthropic pushed pretraining of its next model to January and asked for a legal pause on AI building AI. What that means for teams that depend on Claude."
category: ai
tags:
  - "anthropic"
  - "claude"
  - "ai safety"
  - "frontier models"
  - "ai regulation"
  - "recursive self-improvement"
createdAt: 2026-12-01T12:30:00.000Z
updatedAt: 2026-12-01T12:30:00.000Z
tldr: "Anthropic delayed pretraining its next model by at least six weeks, to January, to harden security, and will wait 14 days before using new models to improve future ones. Amodei wants a 60 to 90 day version written into law."
keyTakeaways:
  - "Anthropic has delayed pretraining of its next model by at least six weeks, from November to January, and says it will extend the delay if security and safety progress falls short."
  - "Amodei says the delay was not caused by any incident; Anthropic reports fixing more than 18,000 internal security issues and moving 100+ more technical staff onto safety and security work."
  - "As a voluntary experiment, Anthropic will not use a new frontier model for capabilities research for 14 days after training it."
  - "Amodei wants law to impose a 60 to 90 day waiting period, extendable by a qualified agency, before a significantly more capable model can be used to build its successors."
  - "Builders should ship on today's models, keep provider choice configurable, and treat next-model dates as estimates rather than commitments."
sources:
  - title: "We Must Pace the Frontier, Part 2"
    url: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2"
    publisher: "Dario Amodei"
  - title: "Anthropic delays its next AI model as Amodei calls for laws to slow the frontier"
    url: "https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/"
    publisher: "TechCrunch"
  - title: "Anthropic climbs above $100 for first time since debut as Amodei calls for AI curbs"
    url: "https://www.cnbc.com/2026/11/30/anthropic-delays-ai-model-pretraining-january.html"
    publisher: "CNBC"
---

Anthropic has pushed back pretraining of its next Claude model by at least six weeks, from November to January, so it can tighten security and alignment first. Its CEO, Dario Amodei, also wants a law that would stop labs from using a much stronger model to build the next one for 60 to 90 days. For anyone building on Claude, the practical message is simple: the next model arrives when it arrives, so plan around what ships today.

## What happened

On 30 November 2026, Amodei published "We Must Pace the Frontier, Part 2" on his personal site. In it he says Anthropic has delayed pretraining of its next model by at least six weeks, from November to January. Pretraining is the large, expensive first phase where a model learns from a huge body of text. If Anthropic isn't satisfied with its safety and security progress by January, the essay says the delay will be extended.

Amodei is explicit that no safety or security incident caused the delay. The stated goals are harder-to-steal model weights and better alignment. The essay lists what the company is doing with the time:

- More than 18,000 security issues in internal systems found and fixed.
- Dozens of technical staff from reinforcement learning, pretraining and inference already moved to alignment, security, monitoring and safeguards, with more than 100 more being moved, including several senior capabilities leads.
- Highly restricted compute clusters now required for training and running the most sensitive frontier models.
- Third-party software dependencies replaced with internally built code where possible.

Smaller-scale internal research continues, which Amodei says recovers some, but far from all, of the lost time. TechCrunch reported the same timeline, the 100+ staff move and the restricted clusters.

The second announcement is a voluntary experiment. For 14 days after training any model that advances the frontier, Anthropic will not use it for research aimed at improving future AI capabilities. Safety work such as security and alignment is exempt once the model is cleared for internal use.

The third is a policy ask. Amodei proposes five principles for AI legislation, one of which is a "speed limit" on what he calls full recursive self-improvement (RSI), where AI systems do most of the work of building better AI systems. The law would set a waiting period of perhaps 60 to 90 days during which a significantly more capable model cannot be used to improve future frontier models. A "qualified agency", with CAISSI given as an example, could lengthen it. His reasoning fits in one line: "The only way to ensure universal compliance is to mandate it in law." He prefers federal rules that set a minimum standard, leaving states free to go further.

CNBC reported that Anthropic's shares closed up nearly 16% on the day, back above $100 for the first time since its 19 November market debut.

## Why it matters

A lab slowing its own pretraining is a supply event for everyone downstream. Plenty of products are built on the assumption that a stronger model will turn up every few months and fix today's weak spots. A six-week minimum delay, with an open-ended extension clause, makes that assumption shakier for Claude specifically.

The 14-day rule matters for a different reason. The real worry Amodei is describing is speed: a lab using each new model to speed up building the next one. TechCrunch notes that the evaluator METR found Anthropic's capability progress nearly doubled over the past year, mostly through using its own AI. A waiting period is meant to put a brake on that loop.

Not everyone is impressed. Andrew Yoon of CivAI told TechCrunch that both the 14-day and the 60 to 90 day windows are "too fast." Charlie Bullock of LawAI argued that Anthropic's lobbying hasn't matched the CEO's essays. Both points deserve a hearing.

## How a self-improvement waiting period works

Think of it as a cooling-off period on a specific use of a model, not on the model itself. After a new frontier model is trained, the lab can still test it, use it for security and alignment, and potentially ship it. What it can't do, for the length of the window, is point that model at research meant to make the next model smarter.

According to CNBC, Amodei describes the waiting period as "a control rod", borrowing from nuclear reactors, where rods absorb neutrons to slow the chain reaction. The window gives testers and evaluators time to understand the new model before it starts compounding.

The hard parts are definitions. What counts as "significantly greater capabilities"? Where does safety research end and capabilities research begin? The essay concedes in a footnote that these lines are blurry, and says exceptions would need to be scoped narrowly enough that labs cannot game them.

## My take

I think the delay itself is real and worth crediting. Fixing 18,000 internal issues and moving senior capabilities leads onto security is a cost a company pays, not a press line. The 14-day experiment is small, and Amodei admits it is much shorter than what he'd legislate, but it is a concrete commitment with a number attached.

I'm less convinced the legislated version is enforceable as described. A training run is visible: it consumes huge amounts of compute and power. Using a model internally to help write training code is not. It looks like an engineer opening a chat window. An agency can't verify a self-improvement pause from outside; it needs logs of internal model use, access controls tied to model versions, and inspectors who can read them. The essay's embedded evaluators with employee-like access point in that direction, but the mechanics for this specific rule aren't spelled out.

That's an audit problem, and I've spent a lot of time on audit problems. My research on [what audit logs need after redaction](/research/audit-logs-after-redaction) comes down to this: if the log can't show who did what with which system, you can't prove a rule held. A self-improvement limit needs the same plumbing.

It's also a contrast with OpenAI. Last week I wrote about [Jakub Pachocki's proposal for shared industry limits](/blog/openai-pachocki-industry-ai-limits), which named no number and no verifier. Anthropic has at least named numbers and asked for a regulator. Neither has explained who checks internal use.

## What to do about it

**For builders on Claude or any frontier API:** Ship on the model you have today. If a feature only works once "the next model" lands, it's a bet, not a roadmap item. Write your evaluations so you can rerun them in an afternoon when a new model does arrive.

**For engineering teams:** Keep the model and provider behind configuration, with per-provider prompt and evaluation suites. Running voice and messaging agents in production taught me that the cost and latency of the model you actually use matter more than the one announced. Spend the waiting time on retries, caching and cost per conversation.

**For companies buying enterprise AI:** Ask vendors how safety-driven delays affect your contract: deprecation notice, committed spend, and whether you'll be told when a release slips.

**For everyone else:** When a lab says it is slowing down, look for a date, a number and someone outside the company who can check. This announcement has the first two.

## What to watch next

- **January.** Whether pretraining actually starts, or Anthropic invokes its own extension clause.
- **The 14-day report.** Amodei says updates will be published as the window changes. A longer window would be the signal that it works.
- **Federal bills.** Whether any bill in the new Congress includes a self-improvement waiting period, and which agency gets it.
- **Other labs.** Whether OpenAI or Google DeepMind match the waiting period. A pace limit only one lab follows is a cost, not a standard.
