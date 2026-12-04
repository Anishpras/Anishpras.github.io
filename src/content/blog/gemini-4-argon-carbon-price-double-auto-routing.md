---
title: "Gemini 4 Prices Doubled, and Argon Calls Will Silently Hit Carbon"
description: "Google's Gemini 4 Carbon and Argon API rates doubled on 1 December, and from 15 December Argon calls auto-route to Carbon. What that does to your AI bill."
category: ai
tags:
  - "gemini"
  - "google"
  - "llm pricing"
  - "ai cost"
  - "model deprecation"
createdAt: 2026-12-04T06:00:00.000Z
updatedAt: 2026-12-04T06:00:00.000Z
tldr: "Gemini 4 Carbon and Argon moved from $2/$10 to $4/$20 per million tokens on 1 December. From 15 December, every API call to gemini-4-argon is silently served by Carbon, which can think longer, so output spend and latency may rise without a deploy."
keyTakeaways:
  - "Introductory pricing for Gemini 4 Carbon and Argon ended on 30 November 2026. Standard rates are now $4 per million input tokens, $20 per million output tokens including thinking tokens, and $0.20 per million cached input tokens."
  - "Google deprecated gemini-4-argon on 1 December. From 15 December, API requests to it automatically route to gemini-4-carbon at Carbon rates, with the same schema and rate limits."
  - "Google itself warns that Carbon can spend more thinking tokens on complex tasks, which can raise output spend and latency per request."
  - "The same changelog entry rerouted gemini-2.5-pro and gemini-2.5-flash to newer models from 1 December, so silent model swaps are now a standing pattern."
  - "Pin model versions you control, alert on tokens per task, and set thinking levels and output caps explicitly rather than trusting defaults."
sources:
  - title: "Gemini API release notes (December 1, 2026)"
    url: "https://ai.google.dev/gemini-api/docs/changelog"
    publisher: "Google AI for Developers"
  - title: "Gemini deprecations"
    url: "https://ai.google.dev/gemini-api/docs/deprecations"
    publisher: "Google AI for Developers"
  - title: "Gemini Developer API pricing"
    url: "https://ai.google.dev/gemini-api/docs/pricing"
    publisher: "Google AI for Developers"
  - title: "Google Gemini 4 Carbon is now publicly available — and it undercuts Claude Fable 5.2 and Opus 5.5 on API price"
    url: "https://venturebeat.com/technology/google-gemini-4-carbon-is-now-publicly-available-and-it-undercuts-claude-fable-5-2-and-opus-5-5-on-api-price"
    publisher: "VentureBeat"
  - title: "Google launches Gemini 4 Neon with Carbon quality at Flash speeds, live for AI Pro"
    url: "https://9to5google.com/2026/11/18/gemini-4-neon-announcement/"
    publisher: "9to5Google"
---

If you call Google's frontier Gemini models through the API, your bill changed this week and your model will change in eleven days. Introductory pricing for Gemini 4 Carbon and Gemini 4 Argon ended on 30 November, doubling the per-token rate. And from 15 December, every request that names `gemini-4-argon` will be answered by Gemini 4 Carbon instead, a model Google says can think longer and cost more per request. Nobody has to deploy anything for either change to reach production.

## What happened

Google's Gemini API release notes for 1 December 2026 contain three changes that matter for cost.

**Prices doubled.** The introductory period for Carbon and Argon ended on 30 November. Standard paid-tier rates are now $4.00 per million input tokens, $20.00 per million output tokens (thinking tokens included) and $0.20 per million cached input tokens. Google's pricing page lists Batch and Flex at half that ($2 and $10) and Priority at $7.20 and $36. Both VentureBeat, when Carbon became publicly available on 10 November, and 9to5Google, when Gemini 4 Neon launched on 18 November, reported the earlier rate of $2 input and $10 output with an end date of 30 November, so the increase was announced in advance.

**Argon is deprecated, and its calls will be rerouted.** From 15 December, Argon can no longer be selected in Google AI Studio, and API requests to `gemini-4-argon` will automatically route to `gemini-4-carbon` at Carbon rates. Google says both models share the same API schema and rate limits, "so existing integrations keep working", and the list prices match. Its deprecations page gives Argon a release date of 13 October 2026, so it will have lived about two months.

**Older models were already swapped.** The same entry says requests to `gemini-2.5-pro` now route to `gemini-3.8-flash`, and requests to `gemini-2.5-flash` route to `gemini-3.5-flash-lite`, both effective 1 December and billed at the new model's rates.

## Why it matters

"Same price, same schema" sounds harmless, but Google's own note adds the caveat that matters: Carbon "can spend more thinking tokens on complex tasks, which can raise your output token spend and latency per request." It tells developers to review `thinking_level`, `max_output_tokens` and client timeouts before 15 December.

That's the real story. For reasoning models, the per-token price is only half the cost. The other half is how many tokens the model decides to spend thinking, and that is a property of the model, not of your code. Swap the model underneath an unchanged request and your cost per task can move even though the rate card didn't.

Latency moves too. If you run anything interactive (a voice agent, a chat widget, an agent loop with a per-step timeout), a model that thinks longer can push requests past timeouts you tuned for Argon. That shows up as retries, which cost more tokens, or as failures your users see.

## How reasoning-model billing works

A reasoning model produces two kinds of output: the answer you see and the hidden "thinking" it does first. Google bills both as output tokens, at $20 per million on Standard for Carbon. Output tokens are five times the price of input tokens, so in an agent that thinks a lot, output dominates the bill.

That's why the controls Google lists matter:

- **`thinking_level`** sets how hard the model is allowed to think. Leaving it on a default hands that decision to whichever model is behind the alias today.
- **`max_output_tokens`** caps the total, thinking included. It's your hard ceiling on cost per request.
- **Client timeouts** decide what happens when a request runs long: give up, retry, or fall back.

Cost per task is roughly input tokens times the input rate, plus thinking and answer tokens times the output rate, multiplied by the number of calls the task needs. A doubled rate doubles the first two terms. A model that thinks more raises the second term again. A model that times out and retries raises the third.

## My take

I don't think Google did anything underhanded here. The intro price had a published end date, the deprecation comes with two weeks' notice, and auto-routing is kinder than a hard shutdown that returns errors. Teams that don't read release notes would rather have a working, pricier call than a broken one.

But the pattern bothers me. Three model swaps in one changelog entry, plus a frontier model retired two months after launch, means the model name in your config is increasingly a request rather than a guarantee. When I helped take an AI agent platform from roughly $50K a month to under $8K, most of the savings came from knowing exactly what each conversation cost and which knobs moved it. Silent routing undermines exactly that kind of control.

I'd also question the comparison everyone will make. "Carbon is cheaper than competitor X per token" is only half the comparison. The number that matters is cost per completed task at the thinking level you actually need, and the only way to get it is to measure your own workload.

## What to do about it

**For builders on Gemini:**

- Search your code and config for `gemini-4-argon`, `gemini-2.5-pro` and `gemini-2.5-flash`. Decide deliberately between Carbon and Gemini 4 Neon, which Google suggests for faster responses and lower per-turn spend and which 9to5Google reports at $3 input and $15 output.
- Set `thinking_level` and `max_output_tokens` explicitly on every call path. Don't inherit defaults.
- Rerun your evaluation set on Carbon before 15 December and compare output tokens per task, latency at the 95th percentile and quality. Re-tune timeouts from those numbers.
- Move non-urgent work (summaries, back-office agents, evaluations) to Batch or Flex, which Google lists at half the Standard rate.

**For teams and finance owners:** alert on tokens per task, not just monthly spend. A monthly total hides a per-request jump until the invoice arrives. If AI spend is growing faster than usage, an [AI cost review](/hire/ai-cost-reduction) is usually the quickest way to find out which calls are driving it.

**For everyone else:** expect AI subscription prices and usage limits to keep shifting. Introductory pricing is a launch tactic, not a promise.

## What to watch next

- **15 December.** Watch your output-token and latency dashboards the day Argon traffic moves to Carbon.
- **The next deprecation entry.** Google's deprecations page already shows `gemini-3.7-flash` and `gemini-3.5-flash` routing to newer models. Each new entry is a model change you didn't deploy, so check that page monthly.
- **Neon's pricing.** If Neon becomes the default recommendation for agents, its rate card matters more than Carbon's for most teams.
- **Other providers.** If OpenAI and Anthropic also start auto-routing retired model names, pinning versions and measuring cost per task will become routine for everyone.
