---
title: "AWS's Agent Governance Stack Matters More Than Its New Ergo Model"
description: "Garman's re:Invent keynote brought Ergo, Greenlight, IAM agent identities and Bedrock spend caps. The governance pieces are what teams should test first."
category: ai
tags:
  - "aws"
  - "re:invent"
  - "ai agents"
  - "agent identity"
  - "automated reasoning"
  - "open weights"
createdAt: 2026-12-02T12:31:00.000Z
updatedAt: 2026-12-02T12:31:00.000Z
tldr: "AWS launched Ergo, its first open-weights model, along with three agent controls: Greenlight rule checks, IAM identities for agents, and Bedrock dollar caps. The controls are all previews, and they matter more than the model."
keyTakeaways:
  - "Ergo is a 1.1-trillion-parameter mixture-of-experts model with 55B active parameters, free to download under Amazon's own licence and $1/$3 per million input/output tokens on Bedrock."
  - "AWS Greenlight (preview) turns plain-language rules into deterministic checks that run outside the agent and block any action that breaks a rule."
  - "IAM for agents (preview) gives each agent its own attested, SPIFFE-compliant identity with short-lived credentials, layered on existing IAM roles and logged in CloudTrail."
  - "Bedrock Gateway (gated preview) enforces daily, weekly or monthly dollar limits per user, group or IAM role and stops requests before they reach a model."
  - "None of the governance pieces has published pricing or a GA date, so pilot them now but keep your own guardrails in place."
sources:
  - title: "AWS Identity and Access Management (IAM) announces support for agent and workload identity (preview)"
    url: "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/"
    publisher: "AWS"
  - title: "AWS Greenlight lets organizations trust AI agents with their most complex work"
    url: "https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents"
    publisher: "Amazon"
  - title: "New cost controls and smart routing in Amazon Bedrock give companies even more confidence to scale AI in production"
    url: "https://www.aboutamazon.com/news/aws/amazon-bedrock-gateway-smart-routing-reduced-ai-costs"
    publisher: "Amazon"
  - title: "Amazon-FMR/Ergo model card"
    url: "https://huggingface.co/Amazon-FMR/Ergo"
    publisher: "Hugging Face"
  - title: "AWS re:Invent 2026: Matt Garman's keynote takes on trust, cost and security to get AI agents out of the pilot phase"
    url: "https://itwire.com/business-it-news/data/aws-re-invent-2026-matt-garmans-keynote-takes-on-trust-cost-and-security-to-get-ai-agents-out-of-the-pilot-phase"
    publisher: "iTWire"
  - title: "AWS presents a new way to rein in rogue agents"
    url: "https://www.theregister.com/ai-and-ml/2026/12/01/aws-presents-a-new-way-to-rein-in-rogue-agents/5313531"
    publisher: "The Register"
---

AWS CEO Matt Garman used his re:Invent keynote on Tuesday, 1 December 2026, to launch Ergo, Amazon's first open-weights model, alongside three controls for AI agents: Greenlight for provable rules, IAM identities for agents, and dollar caps on Amazon Bedrock. The model got the headlines. I think the controls matter more, because they target the three things that keep agents in pilot: you can't tell which agent did what, you can't prove it stayed inside policy, and you can't stop it spending.

## What happened

iTWire reports that Garman framed the keynote around three blockers: trust, cost and security. AWS published a post or announcement for each launch below, and all of the governance pieces are previews.

**Ergo.** The Hugging Face model card describes a mixture-of-experts model with 1.1 trillion total parameters and 55 billion active per token. It has a 1-million-token context window and up to 128,000 output tokens. It ships under the Amazon Ergo Open-Weights License, which is free and permits commercial use, fine-tuning and redistribution under an acceptable use policy. iTWire adds that hosted-model providers with more than $20 million in yearly revenue need a separate deal with Amazon. On Bedrock it costs $1 per million input tokens and $3 per million output tokens. The smallest download, an MXFP4 build, is 626 GB. iTWire reports that Amazon's SVP Peter DeSantis conceded it trails the newest closed models.

**AWS Greenlight (preview).** Teams write rules in plain language, and Greenlight converts them into deterministic rules using automated reasoning. Per Amazon, the rules run in an enforcement engine outside the agent's reasoning loop, inside the open-source Strands Box sandbox, and every action is checked. The Register adds that rules are written in Dogwood, an open-source policy language based on temporal logic, so a rule can depend on what the agent did earlier in the session. Greenlight can also draft rules from runbooks and past agent behaviour. It ships as a Kiro power and as a plugin for Claude Code and Codex. Pricing and a GA date have not been announced.

**IAM for agents (preview).** AWS's announcement says each agent or workload gets its own identity on top of an existing IAM role. The role defines permissions. The identity records which agent made each request. AWS "issues each identity only after the service running the workload proves what it is." Credentials are short-lived JWTs or X.509 certificates that renew automatically, the identities follow the SPIFFE standard, and requests are auditable in CloudTrail. It works with Amazon EKS and Bedrock AgentCore Runtime and Gateway in all commercial regions.

**Bedrock Gateway spending limits (gated preview).** Per Amazon, admins set a dollar limit for each user, group or IAM role. Once the limit is hit, requests stop before they reach a model. Each response shows the remaining budget, and every limit change is logged in CloudTrail. A companion smart-routing feature claims 40% to 50% lower inference cost in early results.

Garman also announced AWS Context reaching general availability, an Athena query engine powered by DuckDB in preview, new Graviton5 instances, and an update on Trainium4, which is due in 2027.

## Why it matters

The common way to build agent guardrails today is a stack of homemade parts. Teams give the agent one shared service role or API key. They put the rules in the system prompt and maybe add a classifier on outputs. They track cost with a dashboard someone checks after the bill arrives. Every one of those parts fails quietly. A shared role means your audit log says "the agent" did something, not which agent or which run. A prompt rule is a suggestion the model can reason its way around. A dashboard tells you about a runaway loop after the money is gone.

AWS is moving each of those into the platform, outside the model. Identity comes from attestation, policy is enforced by a separate engine, and the budget is checked before the request reaches a model. If that holds up, the teams that win are the ones in regulated industries that couldn't approve agents at all. The losers are the startups selling agent-identity or spend-control layers to AWS customers, who now compete with a default.

## How provable agent policy works

Automated reasoning uses mathematical logic to check every possible case, not a sample of them. Greenlight's version, as The Register describes it, turns your rules into formal logic and checks each tool call against them before it runs. Because Dogwood is a temporal logic, rules can be about sequences. One example in the coverage is that an agent which has touched a confidential database loses internet access for the rest of the session. A prompt can't reliably express that, and a per-call permission check can't see history.

The important limit is that a proof covers only the rules you wrote. Greenlight can stop an agent from doing forbidden things. It can't make the actions it allows correct. If a rule is missing or wrong, the proof is still valid and the agent still misbehaves.

## My take

I build an omnichannel agent platform at Assistable AI, and the failures that cost money are rarely the model being dumb. They are an agent retrying a tool call that already succeeded, or running a loop nobody capped, or doing something you can't trace to a single run afterwards. Identity and spend caps go straight at those. Getting our own operating cost from roughly $50K a month to under $8K taught me that cost control has to be a hard limit in the request path, not a report. Bedrock Gateway's "stop before the model" design is the right shape.

I'm less excited about Ergo than the headlines suggest. A 1.1-trillion-parameter model with a 626 GB minimum download is open in licence terms, but most teams will still run it on Bedrock, and AWS's own executive says it trails the newest closed models. The $1/$3 price is attractive for high-volume agent work, and I'd benchmark it on my own tasks before trusting Amazon's own benchmark claims.

On identity, I like that AWS built on SPIFFE and attestation instead of inventing a format. I'd still note that the issuer and the policy engine are AWS's, so portability is partial. Identity also only helps if your logs keep it. I've written about [what audit logs need after redaction](/research/audit-logs-after-redaction), and an agent ID that gets stripped downstream is worth little.

My concern is that all three are previews with no prices. I wouldn't rebuild a production control plane around a service whose cost I can't model.

## What to do about it

**For builders:**

1. **Give every agent its own identity now,** even before you adopt IAM for agents. Separate roles per agent type, short-lived credentials and an agent or run ID in every log line.
2. **Move rules out of prompts.** Check tool calls against an allow-list in code before they execute. That design maps cleanly onto Greenlight later.
3. **Put a hard budget in the request path.** Set a per-key or per-agent cap that rejects calls, not just an alert.

**For teams and companies:** Request the Greenlight, IAM for agents and Bedrock Gateway previews and trial them on one internal agent, alongside the guardrails you already have. Write down the rules you'd want enforced; that list is useful whatever tool you pick. Benchmark Ergo against your current model on cost per completed task, not on public leaderboards. Yesterday's [developer keynote recap](/blog/aws-reinvent-2026-agents-developer-tools) covers the Kiro and Project C2 side.

**For everyday users:** Nothing changes yet. Over time, this kind of control should make it safer to let an agent act on your accounts.

## What to watch next

- **Pricing and GA dates** for Greenlight, IAM for agents and Bedrock Gateway. Per-check pricing on Greenlight would decide whether teams run it on every tool call.
- **Multi-agent support in Greenlight,** which Amazon lists as future work. Most real agent systems call sub-agents, and rules that stop at one agent leave gaps.
- **Independent Ergo results** on agent tasks, and whether other hosts serve it under the $20 million clause.
- **Whether identity flows outside AWS,** through the IAM Credential Broker preview to third-party services.
