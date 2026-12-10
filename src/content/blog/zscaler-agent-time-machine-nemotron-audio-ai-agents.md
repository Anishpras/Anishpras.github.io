---
title: "Zscaler Adds Agent Time Machine and Audio Guardrails for Voice AI"
description: "Zscaler launched Agent Time Machine, Endpoint AI Security and NVIDIA Nemotron 3.5 ASR audio protection to trace and police enterprise AI agents."
category: ai
tags:
  - "zscaler"
  - "voice ai"
  - "ai agents"
  - "nvidia nemotron"
  - "agent observability"
createdAt: 2026-12-10T11:00:00.000Z
updatedAt: 2026-12-10T11:00:00.000Z
tldr: "Zscaler rolled out Endpoint AI Security across its 65M-device client base on 9 December alongside Agent Time Machine for session replay and NVIDIA Nemotron 3.5 ASR audio inspection for voice agents. Giving agents an identity is easy; proving what they did is the real gap."
keyTakeaways:
  - "On 9 December 2026, Zscaler announced general availability of Endpoint AI Security through its existing client running on more than 65 million devices, covering laptops, servers, containers, Kubernetes and IDE extensions."
  - "Zscaler AI Guard now integrates NVIDIA Nemotron 3.5 ASR to transcribe and inspect voice-agent calls and meeting audio in real time, blocking spoken jailbreaks, data poisoning and data loss."
  - "Agent Time Machine gives security teams a step-by-step replay of what an agent loaded, ran, read and tried to send, paired with prompt-to-data lineage spanning Claude Code, Claude Cowork, OpenAI Codex and Devin."
  - "Zscaler EVP Dhawal Sharma told SiliconANGLE that agents are moving into finance and HR at roughly 50 times human user scale, and that agent authorization remains unsolved because tokens lack task intent."
  - "Zscaler also embedded OpenAI GPT cyber models (via the Daybreak Defense Network) and Anthropic's Claude Mythos 5.1 (in preview for Exploit Paths) to trace risky agent and MCP server combinations."
sources:
  - title: "New Innovations For Securing AI Agents Everywhere"
    url: "https://www.zscaler.com/blogs/security-research/new-innovations-securing-ai-agents-everywhere"
    publisher: "Zscaler"
  - title: "AI agents have identities. Zscaler wants to hold them accountable"
    url: "https://siliconangle.com/2026/12/09/ai-agents-have-identities-zscaler-wants-to-hold-them-accountable/"
    publisher: "SiliconANGLE"
  - title: "Zscaler gives security teams a way to retrace AI agent actions after an incident"
    url: "https://www.helpnetsecurity.com/2026/12/09/zscaler-ai-security-innovations/"
    publisher: "Help Net Security"
---

Zscaler expanded its AI security platform on 9 December 2026 with three capabilities aimed straight at production AI agents: generally available Endpoint AI Security delivered through its existing 65-million-device client, an audit-replay tool called Agent Time Machine, and real-time voice-call and meeting audio inspection powered by NVIDIA Nemotron 3.5 ASR. The release reflects a practical truth that enterprise teams are discovering the hard way: issuing an agent an identity token takes ten minutes, while proving what a voice or coding agent actually did across five tools and three clouds is still mostly guesswork.

## What happened

In a 9 December blog post by Dhawal Sharma, Zscaler's executive vice president of AI security and strategic initiatives—and follow-up reporting by SiliconANGLE and Help Net Security—Zscaler laid out a broad update to Zscaler Security for AI covering endpoints, cloud coding sessions and live audio pipelines.

First, Endpoint AI Security moved into general availability via the Zscaler Client Connector already deployed on more than 65 million devices, avoiding a separate endpoint agent install. The software discovers local assistants, coding agents, skills and Model Context Protocol (MCP) servers across user laptops, servers, Windows Subsystem for Linux (WSL), containers, Kubernetes and IDE extensions, feeding that context into Zscaler's AI Access Graph (generally available since September 2026).

Second, Zscaler introduced Agent Time Machine and end-to-end data lineage for agents. Agent Time Machine records and replays an agent's actions step by step—which skill it loaded, which commands it executed, which files it read, where it attempted to send data and which policy verdict fired—ordered by risk so investigators can retrace the past 24 hours or seven days. The same lineage trail extends to cloud agent sessions with runtime policy covering Claude Code, Claude Cowork, OpenAI Codex and Devin.

Third, Zscaler expanded Zscaler AI Guard with real-time audio attack protection built on NVIDIA Nemotron 3.5 ASR (automatic speech recognition). The feature inspects customer calls handled by voice agents as well as recorded meeting audio sent into AI tools, blocking spoken jailbreaks, data poisoning and sensitive data leaks. Zscaler also added bring-your-own-detector support and wired OpenAI's GPT cyber models (through the Daybreak Defense Network) and Anthropic's Claude Mythos 5.1 (in limited preview for Exploit Paths) to flag risky combinations of agent permissions and MCP configurations.

## Why it matters

Two details in this launch matter directly to product and engineering teams building voice and workflow agents.

The first is audio as an untrusted prompt surface. Most guardrail stacks still assume inputs arrive as clean UTF-8 text in a chat box. As Zscaler put it plainly, "an instruction hidden in speech is still an instruction." A caller speaking a social-engineering payload to an inbound phone agent, or a malicious participant dropping spoken instructions into a recorded sales call that later feeds a summarization agent with CRM write permissions, bypasses text-only filters unless transcription and policy enforcement sit inline before tool execution.

The second is the gap between authentication and intent. Sharma told SiliconANGLE that non-engineering teams—including finance, CFO and HR groups—are now building agentic workflows touching forecasts, payroll and personnel records, and predicted agents will operate at roughly 50 times the scale of human users. Identity providers can mint an OAuth token for an agent today, yet a fully authorized support agent built for 9-to-5 customer service can still deviate from its intended job by burning tokens at midnight or answering off-policy topics without tripping a traditional data-loss rule.

## How inline voice guardrails and agent replay work

Securing multimodal agents requires linking three layers that historically lived in separate systems:

1. **Permission mapping (before the prompt):** An access graph enumerates every agent, local skill and MCP server alongside the files, APIs and cloud buckets it can reach. Shrinking over-scoped permissions lowers blast radius before any prompt injection occurs.
2. **Inline speech and prompt inspection (during the turn):** For voice agents and meeting pipelines, a fast streaming speech-to-text model (here, NVIDIA Nemotron 3.5 ASR) transcribes audio into text inside the policy path. Content and behavior detectors check the transcript for jailbreak attempts, prompt injection patterns or sensitive identifiers such as Social Security numbers before the model triggers downstream tools.
3. **Flight-recorder telemetry (after the turn):** Recording every prompt, loaded skill, tool call, accessed file, network destination and policy decision produces a chronological lineage graph. When an incident happens, teams replay the exact sequence rather than piecing together fragmented web-proxy and SaaS logs—and can distinguish a compromised human misusing an agent from an agent hijacked by untrusted input.

## My take

I've built and scaled omnichannel voice and chat agents handling tens of millions of real conversations at Assistable AI and earlier in AI telecom at Attack Capital, and the "flight recorder" framing is spot-on. Almost every painful production incident I've debugged in agent systems looks the same: an agent called three tools across two external APIs, one timed out or returned unexpected text, and without a deterministic trace tying the user turn to every tool input, retry and output, engineers waste hours guessing what actually happened. That is also why I published independent research on [what audit logs need after redaction](/research/audit-logs-after-redaction)—when you mask sensitive fields for privacy, naive logging destroys the exact correlation trail investigators need later.

Adding inline speech inspection via Nemotron 3.5 ASR is the right direction for enterprise voice pipelines, though voice builders should test latency carefully before putting any inline security proxy in front of a live phone call. In real-time telephony, adding even 150 to 300 milliseconds to a turn breaks conversational cadence and causes callers to talk over the bot. The architectural challenge is running speech transcription and policy checks in parallel with—or directly inside—the existing streaming voice activity detection and speech-to-text stage instead of stacking a second serial ASR hop in front of it.

I also agree with Sharma's observation about point-product consolidation. After F5's $700 million Zenity deal last week and Zscaler shipping Agent Time Machine straight into its existing 65-million-device client, standalone agent-observability startups are running out of time to prove they offer deeper intent verification than the network platforms enterprises already pay for.

## What to do about it

**For teams building voice and omnichannel AI agents:**

- Treat live phone audio and meeting recordings as untrusted prompt input, not clean user speech. Validate tool arguments server-side and enforce strict allowlists on which tools a voice agent can invoke without human confirmation.
- Benchmark end-to-end turn latency before adding any inline ASR or guardrail proxy to a telephony pipeline; reuse a single streaming transcript for both response generation and safety checks where possible.
- Define each agent's operating envelope before launch: allowed tools, working hours, per-session token caps and maximum tool calls per turn, and log every call with a replayable trace ID.

If you're building production phone, SMS or chat agents and want clean tool-calling boundaries, low-latency pipelines and replayable observability from day one, that is the focus of my [voice AI agent development](/hire/voice-ai-agents) work.

**For enterprise security and IT leaders:**

- Inventory agents running outside engineering—especially on employee laptops and inside finance, HR and support teams—before buying standalone point tools, and test whether your existing network or endpoint platform already covers session replay.

## What to watch next

- **Real-world latency benchmarks on Nemotron 3.5 ASR guardrails:** Watch whether enterprise voice-agent operators can run Zscaler AI Guard inline on live customer calls without noticeable barge-in or turn-taking delays.
- **Exploit Paths general availability:** Zscaler's Claude Mythos 5.1 integration for tracing multi-step agent and MCP attack chains is still in limited preview; watch how accurately it separates real exploit paths from noisy developer configs.
- **Intent-based authorization standards:** Zscaler acknowledged that true intent enforcement remains unsolved; watch whether token-budget, schedule and task-scope policies become standard fields in enterprise agent identity specs across Okta, Entra and AWS in 2027.
