---
title: "Meta Ships Muse Ember 1.1 at $0.07/M Input: Subagent Routing Wins"
description: "Meta cut Muse Ember 1.1 pricing 30% to $0.07/$0.35 per million tokens and dropped its 200K-token long-context surcharge. What it changes for agent builders."
category: ai
tags:
  - "meta"
  - "muse ember"
  - "ai agents"
  - "inference pricing"
  - "subagents"
createdAt: 2026-12-09T11:00:00.000Z
updatedAt: 2026-12-09T11:00:00.000Z
tldr: "Meta released Muse Ember 1.1 on 8 December as a worker model for multi-agent workflows, cutting token prices 30% to $0.07 input and $0.35 output per million tokens while removing its 200K-token long-context premium. It also works with OpenAI and Anthropic SDKs."
keyTakeaways:
  - "Meta launched Muse Ember 1.1 on 8 December 2026—free for its first week—at $0.07 per million input tokens and $0.35 per million output tokens, 30% below Muse Ember 1.0."
  - "Cached input token pricing drops 50% compared with Ember 1.0, and Meta eliminated the long-context premium it previously charged on prompts above 200,000 input tokens."
  - "On Terminal-Bench 4.1-AA, Meta reports Muse Ember 1.1 scored 54% (up 12 points from Ember 1.0) compared with 33.3% for Anthropic's Claude Haiku 5.5."
  - "Meta positions Ember 1.1 as a high-volume worker model paired with a frontier planner, and the Meta Model API accepts both OpenAI and Anthropic SDKs for low-friction swapping."
  - "Teams testing the API should check Meta's data-governance split: Standard Services exclude customer prompts from training, while Discounted Services may use content to train models."
sources:
  - title: "Meta Model API | Put Muse models to work for your business"
    url: "https://enterprise.atmeta.com/muse-models/"
    publisher: "Meta"
  - title: "Meta launches Muse Ember 1.1 with major efficiency improvements"
    url: "https://siliconangle.com/2026/12/08/meta-launches-muse-ember-1-1-with-major-efficiency-improvements/"
    publisher: "SiliconANGLE"
---

Meta released Muse Ember 1.1 on 8 December 2026, cutting prices 30% to $0.07 per million input tokens and $0.35 per million output tokens while scrapping its long-context surcharge above 200,000 tokens. Meta is pitching the model explicitly as a high-volume worker that sits behind a frontier planner to run repeatable tool calls, code edits and document processing at a fraction of frontier cost. For teams shipping production voice and chat agents, dropping the long-context penalty matters more than the headline benchmark win because agent loops accumulate history fast.

## What happened

Just weeks after making Muse Ember 1.0 available to developers, Meta rolled out Muse Ember 1.1 across the Meta Model API and its terminal coding assistant, Muse Code. The model is free to use during its first week. Once promotional access ends, list pricing sits at $0.07 per million input tokens and $0.35 per million output tokens—a 30% reduction from Muse Ember 1.0.

Two pricing changes go further than the base rate cut. Cached token pricing falls by 50% relative to Ember 1.0, and Meta eliminated the "long-context premium" it previously applied to prompts exceeding 200,000 input tokens. Meta attributed the lower serving cost to reduced hardware demand, stating that "longer contexts now add much less to our cost per new token."

On capabilities, Meta highlighted agentic execution, multimodal file handling and coding. On Terminal-Bench 4.1-AA—a command-line benchmark testing tasks such as updating databases and fixing vulnerabilities—Meta reported Muse Ember 1.1 scored 54%, a 12-point jump over Muse Ember 1.0, compared with 33.3% for Anthropic's Claude Haiku 5.5. According to SiliconANGLE, Meta also said Ember 1.1 beat Claude Haiku 5.5 across more than half a dozen additional benchmarks covering coding, document processing and graphics generation.

On the integration and compliance side, Meta's enterprise documentation states that the Meta Model API works directly with both OpenAI and Anthropic SDKs, holds a SOC 2 Type 1 report and ISO 27001 certification, and offers Zero Data Retention (ZDR) for qualified accounts. Meta also draws an explicit line on data governance: Standard Services do not use prompts or responses to train Meta models, whereas Discounted Services may use customer content for training.

## Why it matters

Production agents rarely go broke on their first prompt. They go broke on turn twelve, when system instructions, tool schemas, retrieved CRM records, call transcripts and prior tool outputs have inflated the prompt window past 100,000 or 200,000 tokens. When a provider doubles token rates past a long-context threshold—or raises frontier prices the way Google just did on Gemini 4 Carbon and Argon—unit economics fall apart on the exact long-running conversations that deliver customer value.

Meta's explicit framing of Muse Ember 1.1 as a worker model paired with a frontier planner (such as Muse Wonder) codifies the architecture most experienced agent teams have already converged on. One expensive model handles ambiguous planning or hard escalations; a cheap, fast model executes tool invocations, extraction, routing and structured summaries.

The SDK compatibility choice is equally pragmatic. By supporting OpenAI and Anthropic SDKs out of the box on the Meta Model API, Meta lowers the engineering cost of putting Ember 1.1 behind an existing router for an A/B test without rewriting every client wrapper or tool-calling harness.

## How planner-worker agent routing works

In a single-model agent setup, every turn—whether it is classifying a caller's intent, parsing a JSON webhook payload or deciding whether to refund a $500 invoice—goes to the same frontier model. A planner-worker architecture splits the loop into distinct cost and latency tiers:

1. **Planner tier:** A frontier model decomposes an ambiguous request, resolves conflicting constraints or handles high-stakes edge cases. It runs sparingly—often once per session or only when a worker escalates.
2. **Worker tier:** A fast, low-cost model such as Muse Ember 1.1 handles high-frequency substeps: running tool calls, formatting structured outputs, summarizing long documents, checking state and drafting routine replies.
3. **Prompt caching and long-context efficiency:** Because worker agents replay the same system prompt and tool definitions across dozens of turns, cheap cached input tokens (cut 50% here) and flat pricing above 200,000 tokens prevent per-turn cost from spiking quadratically as conversation history grows.
4. **Attention memory trade-offs:** Standard transformer attention grows quadratically in memory as prompt length doubles. Techniques such as chunking attention into on-chip memory blocks or sparse attention cut the hardware required per extra token, which is what lets providers drop long-context surcharges without losing money on long sessions.

## My take

I've been arguing for months that unit economics—not leaderboard bragging rights—decide which AI agent products survive real traffic. At $0.07 input and $0.35 output per million tokens with no surcharge above 200K tokens and a 50% cut on cached inputs, Muse Ember 1.1 is priced aggressively enough to force every agent team to re-test their worker tier.

I am still treating the 54% Terminal-Bench 4.1-AA score as a vendor claim until I see independent evals on messy production traffic. On omnichannel voice and chat platforms like Assistable AI—where real callers interrupt mid-sentence, phone audio transcribes imperfectly and tool timeouts happen on external CRMs—a cheap model only saves money if its tool-calling accuracy holds up. If a $0.07 model misfires a booking tool 8% more often and triggers retries or human escalations, the "cheap" tier ends up more expensive per resolved conversation than a pricier model that gets it right on the first pass.

The detail I would watch most closely in Meta's docs is the split between Standard Services and Discounted Services. Plenty of teams chase the lowest promotional or discounted tier during a cost-cutting sprint without realizing they just opted their customer transcripts into model training. If you handle client voice logs, support tickets or proprietary repositories, verify which tier you are on and confirm Zero Data Retention before routing production traffic through the API.

## What to do about it

**For teams building voice and chat agents:**

- Audit your token distribution by turn length and task type. Separate planning and escalation turns from high-frequency worker turns (intent routing, slot extraction, document lookup, post-call summaries).
- Run a shadow evaluation during Meta's free launch week using your own production transcripts and tool-call traces—measure tool-argument accuracy, schema validity and p95 latency, not public coding scores.
- Verify your data-governance tier before moving real traffic: confirm you are on Standard Services (not Discounted Services) and request Zero Data Retention if your contracts require it.

If you're designing multi-model routing, tool calling and latency budgets for real-time phone or chat bots, that is the core of my [voice AI agent development](/hire/voice-ai-agents) work.

**For platform engineers:**

- Keep a thin routing layer between your agent code and model SDKs. Because the Meta Model API accepts OpenAI and Anthropic SDK formats, you can test Ember 1.1 as a worker backend behind a feature flag and roll back immediately if failure rates rise.

## What to watch next

- **Post-promo reliability and latency after 15 December:** Free launch weeks attract bursty traffic; watch whether p95 time-to-first-token stays predictable once paid production volume settles in.
- **Independent evals on tool calling and structured outputs:** Look for third-party testing comparing Muse Ember 1.1 against Claude Haiku 5.5 and small Gemini/OpenAI tiers on multi-turn agent failure rates rather than single-shot benchmarks.
- **Long-context pricing responses from competitors:** Now that Meta dropped its 200K-token surcharge on Ember 1.1, watch whether Anthropic, OpenAI and Google trim long-context multipliers on their fast worker models in Q1 2027.
