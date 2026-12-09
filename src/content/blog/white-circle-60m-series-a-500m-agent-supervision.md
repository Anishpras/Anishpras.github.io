---
title: "White Circle Raises $60M at $500M to Supervise AI Agents in Real Time"
description: "Paris AI safety startup White Circle raised a $60M Series A led by DST Global at a $500M valuation to check agent actions in under 100 milliseconds."
category: startups
tags:
  - "white circle"
  - "ai agent supervision"
  - "series a"
  - "dst global"
  - "ai safety"
createdAt: 2026-12-08T13:30:00.000Z
updatedAt: 2026-12-08T13:30:00.000Z
tldr: "Paris AI safety startup White Circle raised $60 million in a Series A led by DST Global Partners at a $500 million valuation. The funding buys dedicated GPUs to run supervision models that check enterprise AI agent trajectories in under 100 milliseconds."
keyTakeaways:
  - "White Circle raised a $60 million Series A led by DST Global Partners at a $500 million valuation, less than seven months after its $11 million seed round."
  - "The company estimates that supervising autonomous agents requires 100 to 400 times more API calls per interaction than a 2023-era chatbot and must evaluate long action sequences in under 100 milliseconds."
  - "A major share of the new capital goes toward dedicated GPU clusters while hardware delivery quotes stretch into months, alongside growing its research and engineering teams."
  - "White Circle also open-sourced Halo, a post-training framework for custom policy models, backed by a December 1 to 13 competition offering $5 million in compute credits and $400,000 in prizes."
  - "Runtime supervision adds a useful enforcement layer, but engineering leaders still need to budget for cumulative latency, per-step cost, and deterministic permission boundaries."
sources:
  - title: "White Circle raises $60M to supervise AI agents in real time"
    url: "https://thenextweb.com/news/white-circle-60m-series-a-ai-agent-supervision"
    publisher: "The Next Web"
  - title: "White Circle Raises $60 Million In Series A At $500 Million Valuation To Supervise AI Agents"
    url: "https://pulse2.com/white-circle-raises-60-million-in-series-a-at-500-million-valuation-to-supervise-ai-agents/"
    publisher: "Pulse 2.0"
---

Paris-based artificial intelligence (AI) safety startup White Circle has raised a $60 million Series A led by DST Global Partners at a $500 million valuation, less than seven months after its $11 million seed round. The bet is that checking single prompts breaks down once autonomous agents chain hundreds of tool calls across company data, so supervision must evaluate full execution graphs in under 100 milliseconds. For builders, the real headline is the infrastructure math: White Circle puts agent supervision at 100 to 400 times the application programming interface (API) calls per interaction of a 2023-era chatbot and is putting fresh capital into dedicated graphics processing unit (GPU) clusters.

## What happened

According to The Next Web and Pulse 2.0, White Circle raised $60 million in Series A funding at a $500 million headline valuation, led by DST Global Partners. The Next Web notes that DST Global also led viktor.com's $100 million round announced the same week. BOND and QuantumLight joined as new backers, alongside returning investors Hummingbird Ventures (which led the $11 million seed round less than seven months ago), Abstract, BoxGroup, Saga VC, SV Angel, Factorial, Ritual, and Valkyrie Ventures. OpenAI's Romain Huet, Mistral's Guillaume Lample, and Hugging Face's Thomas Wolf are angel investors, per The Next Web.

Co-founded by chief executive officer (CEO) Denis Shilov and Elena Iumagulova, with Aleksandr Shteinman as head of engineering, White Circle pairs an internal safety lab with commercial supervision software. Customers span fintech, education, and software, including Lovable.

The lab has published RISE (a red-teaming framework for text-to-image models), CircleGuardBench (a moderation benchmark), and KillBench (which probes hidden biases across 15 models). White Circle also open-sourced Halo, a post-training framework for fine-tuning models on company data and policies. A Halo competition running from December 1 to 13 puts up $5 million in compute credits and $400,000 in prizes alongside partners Amazon Web Services (AWS), Google DeepMind, Hugging Face, Meta, Mistral, Nvidia, and OpenAI.

## Why it matters

Enterprise deployments have shifted from chat widgets to autonomous agents that read files, call APIs, and act across sensitive systems. As White Circle argues in The Next Web's reporting, one conversation with an autonomous agent can set off hundreds of linked decisions. Guardrails built to check one prompt and one reply at a time miss risk that emerges across a chain of steps.

That turns agent supervision into an inference and capital-allocation problem. White Circle estimates that watching these workflows demands 100 to 400 times the API calls per interaction a 2023-era chatbot needed, while still ruling on long agent trajectories in under 100 milliseconds. That explains why a Series A startup is raising $60 million largely to secure dedicated GPU clusters while hardware capacity stays tight and delivery quotes stretch into months.

In practice, that splits the market. Thin guardrail wrappers that route agent traffic through slow general-purpose models will struggle on both latency and margin. Teams that train compact, specialized models on dedicated compute have a much better shot at running inline on production traffic. GPU suppliers benefit too, because every supervised agent run spawns a secondary layer of inference demand.

## How runtime agent supervision works

Runtime supervision operates as an independent control layer between company rules and the tools or models an agent calls. Based on White Circle's description, the system performs four jobs:

1. **Multimodal inspection:** Checking prompts, model replies, files, and images live against policies written by the customer.
2. **Trajectory graph evaluation:** Scoring the full graph of an agent's run rather than isolated messages. Reading an untrusted file and then invoking a sensitive tool looks risky in sequence even when each call looks ordinary alone.
3. **Inline intervention and verification:** Blocking harmful, prompt-injected, or unauthorized actions on the way through, and checking whether the agent completed the task as intended.
4. **Custom post-training:** Using frameworks like Halo to fine-tune smaller models on an organization's own data and internal rules instead of relying on generic classifiers.

Latency is the tightest constraint. If an agent makes 20 sequential tool calls and each check adds half a second, supervision alone adds 10 seconds of wait time. Shteinman framed the engineering bar to Pulse 2.0: "Our engineering challenge is to build infrastructure that can evaluate these actions in milliseconds, at enormous scale, without becoming a bottleneck for the systems it supervises."

## My take

A $500 million valuation less than seven months after an $11 million seed round is steep, and neither source discloses White Circle's revenue. I stay skeptical of headline Series A valuations in early AI categories until enterprise renewal numbers prove buyers will keep paying for a standalone supervision layer.

Still, White Circle is funding the right bottleneck. Securing dedicated GPU clusters to keep trajectory checks under 100 milliseconds treats supervision as an infrastructure problem rather than a policy wrapper. Running an omnichannel AI agent platform across voice, SMS, WhatsApp, and web chat at Assistable AI—where we cut monthly operating costs from roughly $50,000 to under $8,000 by re-architecting our stack—made one lesson stick for me: extra model calls quietly erode both responsiveness and unit economics.

On a live voice agent, adding even 80 to 100 milliseconds per step compounds fast across multi-step tool chains. And if supervising an agent truly multiplies API calls by 100 to 400 times compared with a 2023 chatbot, the pricing model matters as much as detection accuracy. I want to see what supervision adds to cost per completed task before assuming most teams can inspect every hop inline.

I also view runtime supervision as a backup layer rather than a cure-all. Shilov told The Next Web, "Our ambition is to build the control layer for AI, so no organisation has to choose between adopting it and staying safe." Pairing a research lab with production telemetry is a real edge, yet The Next Web also notes that Deliverance AI's chief executive said last week that no agent platform can stop every hijacking. Probabilistic checks cannot replace deterministic basics: scoped credentials, clear handling for [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout), and [audit logs that stay useful after redaction](/research/audit-logs-after-redaction).

## What to do about it

**For engineering leads building AI agents:** Measure how many model turns and tool calls one user task triggers before evaluating supervision vendors. Check your 95th-percentile latency headroom and model what a per-step supervision call does to cost per conversation.

**For technical executives setting AI architecture:** Put deterministic controls in code first—least-privilege tokens, strict tool schemas, and approval gates for destructive actions—then layer runtime supervision on top to catch prompt injection and policy drift. If you are weighing agent governance, build-versus-buy tradeoffs, and unit economics across your engineering team, that is the kind of advisory work I do as a [fractional CTO](/hire/fractional-cto).

**For teams with strict internal policies:** Track open-source post-training tools like Halo if generic classifiers misread your domain rules, but budget for data curation and ongoing inference hosting.

## What to watch next

- **Results from the December 1 to 13 Halo competition:** Whether teams release compact, production-ready policy models or mostly academic benchmarks from the $5 million in compute credits.
- **Latency and pricing disclosures:** Whether White Circle publishes tail-latency benchmarks on multi-hundred-step trajectories and clarifies how it bills for 100x to 400x call volumes.
- **GPU cluster delivery timelines:** With hardware quotes stretching into months, how fast White Circle brings dedicated capacity online will limit how quickly it can serve large enterprise rollouts.
- **Native supervision from model labs:** Several Halo competition partners—including OpenAI, AWS, Google DeepMind, Meta, and Mistral—own the underlying models and clouds, and could bundle trajectory supervision directly into their agent APIs.
