---
title: "Gemini 4 Live Cuts Voice Latency 3x and Talks While Tools Run"
description: "Google's Gemini 4 Live claims 0.39-second first audio, keeps talking while tools run, and holds Gemini 3.8 Live prices. What it changes for voice agent builders."
category: ai
tags:
  - "voice ai"
  - "gemini"
  - "voice agents"
  - "real-time api"
  - "latency"
createdAt: 2026-12-04T08:30:00.000Z
updatedAt: 2026-12-04T08:30:00.000Z
tldr: "Google released Gemini 4 Live on 2 December: one real-time voice endpoint with a fast default mode, optional background reasoning that calls tools while the model keeps talking, and a claimed 0.39-second first audio, at Gemini 3.8 Live prices. The async tool model is the real change for builders."
keyTakeaways:
  - "Gemini 4 Live replaces both Gemini 3.8 Live and 3.8 Live Extended Thinking with one endpoint. Google says it cuts time to first audio by more than 3x, to 0.39 seconds in its own testing."
  - "Prices are unchanged: $0.005 per minute of audio input and $0.018 per minute of audio output on the paid tier, with higher paid-tier rate limits."
  - "With thinking switched on, every function must be NON_BLOCKING: the model speaks progress updates while tools run, and clients must wait for an IDLE status rather than turnComplete."
  - "Voice replication needs Paid Tier 3, a recorded consent statement from the speaker, and stamps all output with a SynthID watermark."
  - "The latency and benchmark numbers are Google's own. Measure on your own calls before switching production traffic."
sources:
  - title: "Introducing Gemini 4 Live and Gemini 4 Live Translate"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
    publisher: "Google"
  - title: "Google announces Gemini 4 Live to power Gemini Live, Android XR, & more"
    url: "https://9to5google.com/2026/12/02/gemini-4-live/"
    publisher: "9to5Google"
  - title: "Gemini 4 Live"
    url: "https://aistudio.google.com/docs/models/gemini-4-live"
    publisher: "Google AI Studio"
  - title: "Thinking in the Live API"
    url: "https://aistudio.google.com/docs/live-api/thinking"
    publisher: "Google AI Studio"
  - title: "Voice replication"
    url: "https://aistudio.google.com/docs/voice-replication"
    publisher: "Google AI Studio"
---

Google released Gemini 4 Live on 2 December, a real-time audio model that it says starts speaking more than three times faster than its predecessor and can keep a conversation going while it calls tools in the background. Prices stay the same as Gemini 3.8 Live. For anyone building phone or voice agents, the latency number will get the headlines, but the bigger change is how the model handles tool calls mid-conversation.

## What happened

Google announced Gemini 4 Live and Gemini 4 Live Translate in a post by Bo Li and Evan Crew of the Gemini Audio team. 9to5Google covered the launch the same day. The model, `gemini-4-live`, runs on the Gemini Live API and replaces both Gemini 3.8 Live and Gemini 3.8 Live Extended Thinking with a single endpoint.

The main claims, all from Google:

- **Latency.** The model page says it "cuts time to first audio by over 3x compared to Gemini 3.8 Live." The blog puts initial latency at 0.39 seconds, down from over a second in the previous generation.
- **Reasoning.** On Tau Voice v2, a voice-agent benchmark, Google reports 79.6% at high thinking, up from 65.1% for Gemini 3.8 Live.
- **Voices.** More than 2,000 preset voices, plus custom voice replication for Paid Tier 3 projects.
- **Live changes.** A `send_context_update` call swaps the system instruction or tools without reconnecting, and "proactive video" lets the model speak when a camera or screen feed changes.
- **Telephony.** The model page lists "upgraded telephony Voice Activity Detection (VAD)" without further detail.

Pricing on the paid tier matches Gemini 3.8 Live: $3 per million audio input tokens (about $0.005 a minute) and $12 per million audio output tokens including thinking (about $0.018 a minute), with higher paid-tier rate limits. Google's blog says developer access is in preview in AI Studio, the Live API and Antigravity.

## Why it matters

Latency is the thing callers notice first. In a phone conversation, a pause of over a second after you stop talking feels like the line dropped, and people start talking over the agent. Getting first audio well under half a second, if it holds on real phone lines, moves a speech-to-speech model into the range where it can replace a hand-built pipeline for many use cases.

The second change matters more to me. Real voice agents spend much of their time waiting on tools: looking up an order, checking a calendar, writing to a CRM. In a blocking design, the model stops, the tool runs, and the caller hears silence. Gemini 4 Live's background reasoning mode is designed so the model acknowledges the request right away, says something like "Checking flights to Seattle...", and finishes the work in parallel.

Holding the price flat while increasing rate limits also changes the calculus. At roughly 2.3 cents per minute for audio in and out, before text and tool tokens, the model cost of a five-minute call is about 12 cents. That's competitive with stitching together separate speech-to-text, LLM and text-to-speech vendors, and it's one bill instead of three.

## How async tool calls work in the Live API

The Live API has two modes, set by `thinking_level`:

1. **Fast default.** Omit `thinking_level` or set it to `MINIMAL`. Function calls can be `BLOCKING` or `NON_BLOCKING`, and you can schedule how results are delivered.
2. **Background reasoning.** Set `thinking_level` to `LOW`, `MEDIUM` or `HIGH`. Now every function declaration must be marked `NON_BLOCKING`. `BLOCKING` calls and result scheduling (`SILENT`, `WHEN_IDLE`, `INTERRUPT`) return an error.

In background mode, the model plans, calls tools and speaks short status updates while it works. Your client gets an `interactionStatus` of `IN_PROGRESS` during that time and should only treat the agent as idle when the status is `IDLE`, not when it sees `turnComplete`. If you get that wrong, your app will think the agent has finished while it's still working, which is how you get double answers or cut-off speech.

Voice replication is gated tightly. You need Paid Tier 3, two genuine recordings from the same adult speaker (10 to 30 seconds of clean speech plus a spoken consent statement), and Google says synthetic audio or audio already carrying SynthID or C2PA watermarks is rejected. All synthesised audio carries an imperceptible SynthID watermark. Stored voices expire a year after last use, and you can delete them immediately.

## My take

I've run voice agents in production across phone, SMS and web chat, and the hardest bugs were never in the model. They were in turn-taking: who is allowed to speak, when a tool result should interrupt, and what the caller hears while the system waits. Google is moving more of that state machine into the model, which is good, but it also means your client code has to understand a new set of statuses. Teams that treat this as a drop-in model swap will ship subtle bugs.

I'm not convinced by the benchmark numbers yet. A 0.39-second first audio measured by the vendor is a claim, not a result. Real latency includes your telephony provider, the network path from your media server to Google and your own processing. The Tau Voice v2 gain is promising, but I'd want to see it on a team's own call recordings.

The consent requirements for voice cloning are the right call. Requiring a spoken consent statement and watermarking every output won't stop determined abuse, but it sets a floor that most voice vendors haven't matched.

One thing to watch: thinking tokens in audio output are billed at the output rate. With background reasoning on, a "simple" call can cost more than you planned. Set the thinking level per use case rather than globally.

## What to do about it

**If you run a voice agent today:**

- Benchmark Gemini 4 Live against your current stack on recorded real calls, measuring first-audio latency at the 95th percentile, not the average.
- If you adopt background reasoning, mark every tool `NON_BLOCKING`, make tool calls safe to repeat, and drive your client state from `interactionStatus`.
- Use `send_context_update` to change instructions mid-call instead of reconnecting, which drops audio.
- Track cost per call with thinking on and off. Don't assume the old per-minute figure still holds.

If you're planning or rebuilding a production voice agent, this is the work I do: [voice AI agent development](/hire/voice-ai-agents), from telephony and turn-taking to tool calls and cost per call.

**For teams buying voice AI:** ask vendors which model they run, whether tools block the conversation and what a caller hears during a slow lookup.

**For everyday users:** the Gemini app and Search Live get the model first. Expect assistants that answer faster and say what they're doing while they look something up.

## What to watch next

- **Independent latency tests** on real phone lines (Twilio, Telnyx, SIP) rather than Google's own setup.
- **General availability.** The blog says preview; the model page lists a stable name. Clear terms and an SLA would make it safe for production phone traffic.
- **Telephony VAD details.** "Upgraded" isn't a spec. Documentation on end-of-speech detection and barge-in behaviour will decide how it performs on noisy calls.
- **Competitor responses.** Expect OpenAI and other real-time voice providers to answer on latency and async tool calling within weeks.
