---
title: "Viktor Raises $100M at a $2B Valuation and Launches Multi-Day AI Jobs"
description: "Warsaw AI startup Viktor raised $100M at a $2B valuation ten months after launch and debuted Viktor Jobs for multi-day autonomous workflows."
category: ai
tags:
  - "viktor"
  - "ai agents"
  - "series b"
  - "autonomous workflows"
  - "enterprise ai"
createdAt: 2026-12-07T11:00:00.000Z
updatedAt: 2026-12-07T11:00:00.000Z
tldr: "Warsaw-based Viktor raised a $100M Series B led by DST Global at a $2B valuation ten months after launch and debuted Viktor Jobs for multi-day workflows. The round bets on agents running durable processes and building internal software."
keyTakeaways:
  - "Viktor closed a $100 million Series B led by DST Global at a $2 billion valuation, seven months after a $75 million Series A led by Accel in May 2026."
  - "With just over 50 employees, Viktor reported $50 million in annualized revenue in September, more than 80,000 businesses using the platform, and nearly 30,000 customer-built tools."
  - "Viktor Jobs lets employees assign multi-day work where the agent plans steps, follows up with colleagues for input, and asks approval before spending money or messaging external contacts."
  - "Multi-day workflows raise the engineering bar: durable state, safe retries, and clear approval gates matter more than chat quality."
  - "Agent-built internal apps are fast to ship on day one, but teams still need named owners for schemas, permissions, and audit trails."
sources:
  - title: "Warsaw-Based Viktor Raises $100M Series B at a $2B Valuation"
    url: "https://www.therecursive.com/warsaw-based-viktor-raises-100m-series-b-at-a-2b-valuation-ten-months-after-launch/"
    publisher: "The Recursive"
  - title: "Polish AI startup Viktor raises $100M Series B at $2B valuation"
    url: "https://www.vestbee.com/insights/articles/viktor-raises-100"
    publisher: "Vestbee"
---

Warsaw-based artificial intelligence (AI) startup Viktor has raised a $100 million Series B at a $2 billion valuation, ten months after launching its workplace agent. Alongside the funding, the company debuted Viktor Jobs, a feature built to let employees delegate tasks that take several days to finish. The deal puts a $2 billion price tag on moving enterprise agents from chat helpers into background workers that run multi-day processes and build internal software.

## What happened

According to The Recursive, Warsaw-based viktor.com closed a $100 million Series B led by DST Global on 7 December 2026, making it Poland's latest unicorn. Accel, Balderton, QuantumLight, European Tech Collective (ETCO), Efficient VC, and Miro co-founder Andrey Khusid participated, alongside existing backers Bek Ventures, KAYA, Inovo, Leonis Capital, s16vc, and Oxford Seed Fund.

The round arrives seven months after Viktor raised a $75 million Series A led by Accel in May 2026, according to Vestbee. Former Meta engineers Fryd Wiatrowski (co-founder and CEO) and Peter Albert founded the company in 2023 under a different business model before pivoting to AI agents and launching Viktor ten months ago.

For a team of just over 50 people, the company's reported traction is steep. The Recursive notes that Viktor reported $50 million in annualized revenue in September, seven months after launch, and says customers have built nearly 30,000 tools. Vestbee reports that Viktor says more than 80,000 businesses now use the product.

Alongside the financing, Viktor announced Viktor Jobs. An employee sets a goal, and Viktor plans the steps, runs the work across several days, follows up with colleagues for missing input, and asks approval before irreversible actions such as sending external messages or spending money. Viktor plans to put the new funding toward handling larger assignments with less supervision, expanding commercial partnerships, and hiring across product, engineering, growth, sales, and operations.

## Why it matters

Two structural shifts sit inside this deal. First is distribution: Viktor works inside Slack, Microsoft Teams, and its own app, connecting to existing company software to retrieve data, generate reports, build dashboards, and run scheduled tasks according to user preferences. Living inside team chat lowers friction compared with introducing another standalone portal.

Second is agent-built internal software. Viktor says its hiring team built an applicant tracking system (ATS) with the agent, and its revenue operations team built a customer relationship management (CRM) system that handles most deals. Among customers, the company cited a two-technician mobile car detailing business in Texas that uses Viktor to send quotes and issue invoices once jobs finish.

That combination puts pressure on mid-market software as a service (SaaS) tools built around a database, forms, and basic automation. When a two-person service business runs quoting and invoicing from chat and a 50-person startup builds its own CRM and ATS, buyers start questioning per-seat software spend. DST Global co-founder Tom Stafford framed the round as a move from AI co-pilots to AI co-workers, a shift that anchors pricing against operational headcount rather than software seats.

## How a multi-day AI agent works

Most workplace agents run inside a short request-response loop: a user asks a question, the model calls one or two application programming interfaces (APIs), and the session ends within a minute. Multi-day work like Viktor Jobs requires four additional pieces:

1. **Durable state and checkpointing:** A three-day workflow cannot rely on an in-memory chat session. Every completed step, fetched record, and pending subtask must be persisted so the runtime can pause and resume cleanly hours later.
2. **Asynchronous human follow-up:** Real work pauses while waiting on people. When an agent messages a colleague in Slack or Teams for input, the orchestrator must park the job, match the reply back to the right job ID, and reload context without leaking threads.
3. **Approval gates for irreversible writes:** Pulling a report is safe to repeat; sending an external email, issuing an invoice, or spending money is not. Reliable runtimes classify tool calls by reversibility and require explicit human approval before irreversible actions.
4. **Safe failure recovery:** Over several days, third-party APIs time out, tokens expire, and upstream records change. Without idempotency keys and strict retry rules, a resumed workflow can send duplicate invoices or double-post updates.

## My take

A $2 billion valuation on $50 million in annualized revenue reported in September implies roughly a 40x revenue multiple, depending on growth since September. That is aggressive, even for a 50-person team scaling quickly. Still, the reported revenue points to paying demand rather than slide-deck hype. One caveat matters: the $50 million revenue milestone, the 80,000 business count, and the 30,000 customer-built tools are company-reported figures rather than audited disclosures, and a figure like 80,000 businesses usually spans small trials alongside paying accounts.

As an engineer, Viktor Jobs is the real test, because multi-day autonomy is where agent demos break in production. Running an omnichannel AI agent platform taught me that single-turn conversations are forgiving, while long workflows fail quietly and expensively. When an external tool call times out mid-job and the agent wakes up hours later, it often cannot tell whether the remote side effect succeeded. I wrote a reproducible report on [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout) for that exact reason: blind retries cause duplicate writes, while refusing to retry leaves jobs stalled.

I am also skeptical about replacing core systems like a CRM or ATS with agent-generated apps once a company grows. Having led engineering on an AI marketing enterprise resource planning (ERP) system with more than 1,000 daily active users, I know version one is the easy part. Schema migrations, role-based permissions, and audit trails six months later are where internal software becomes a maintenance tax.

Fryd Wiatrowski summed up Viktor's operating rule to The Recursive: "At viktor.com we have one rule: whatever we do, we do it for the last time, and then we delegate it to Viktor." That is a sharp discipline for repetitive work, provided a human still owns the generated tools when business rules shift.

Unit economics are the other open question. Multi-day jobs that plan, re-read context, chase colleagues, and recover from errors burn far more inference tokens per completed task than quick chat replies. Keeping cost per job predictable will matter as much as top-line growth.

## What to do about it

**For engineering and platform teams:** Classify every connected tool into read-only queries, reversible internal writes, and irreversible external actions before shipping multi-day agents. Put hard approval gates and idempotency keys in front of irreversible writes, and log every state transition so an operator can trace why an agent paused or messaged a customer two days later. If you are building production agents across messaging or voice channels and want to tighten reliability and unit cost, that is the work I do through [voice and AI agent development](/hire/voice-ai-agents).

**For founders and operations leaders:** Delegate bounded, repetitive workflows first—quoting, invoicing, report generation, and internal follow-ups—before replacing a core CRM or ATS. Whenever an agent builds an internal app, assign one named owner for its data model and access controls.

**For SaaS builders:** Expect buyers to test whether a chat agent can replace basic database-and-form products. Defensibility shifts toward strict permissions, clean audit logs, reliable APIs, and domain logic that generated apps struggle to maintain.

## What to watch next

- **Approval friction versus autonomy:** Whether enterprise buyers let Viktor Jobs run multi-day workflows at scale, or whether frequent sign-off prompts turn them back into supervised checklists.
- **Longevity of agent-built tools:** Whether the nearly 30,000 customer-built tools remain in production six to twelve months later as schemas and processes change.
- **Inference margins on long jobs:** How Viktor prices multi-day execution as token consumption rises, and whether gross margins hold as usage shifts from chat to background work.
- **Enterprise governance:** How Viktor handles scoped credentials, role-based access, and commercial partnerships as it moves into larger regulated organizations.
