---
title: "Google Lets AI Ultra Plans Run Gemini 4 Inside 7 External Coding Agents"
description: "Google's 30-day pilot lets AI Ultra subscribers use Gemini 4 in Amp, Vercel fx, OpenCode and four other coding agents via inference-only OAuth."
category: developer-tools
tags:
  - "google"
  - "gemini 4"
  - "coding agents"
  - "oauth"
  - "developer-tools"
createdAt: 2026-12-10T06:00:00.000Z
updatedAt: 2026-12-10T06:00:00.000Z
tldr: "From 9 December through 9 January 2027, Google is letting personal AI Ultra subscribers use Gemini 4 Carbon, Hydrogen, Neon and 3.5 Flash-Lite inside seven external coding agents on a separate quota using inference-only OAuth scopes."
keyTakeaways:
  - "Google launched a 30-day pilot on 9 December 2026 (running until 9 January 2027) allowing personal Google AI Ultra subscribers ($99.99/mo Ultra 5x or $199.99/mo Ultra 20x) to run Gemini 4 models in seven third-party coding agents."
  - "Eligible tools are Amp, fx from Vercel, Hermes Agent, omp, OpenClaw, OpenCode and Pi, accessing Gemini 4 Carbon, Hydrogen, Neon and Gemini 3.5 Flash-Lite."
  - "Third-party usage draws from a separate monthly allowance and does not reduce existing limits inside Google Antigravity, Google AI Studio or the Gemini app."
  - "Authentication uses a personal Google Account OAuth flow scoped strictly to inference-only permissions—blocking access to Gmail, Drive, Chat, Cloud Billing or Gemini API keys."
  - "Google reiterated that reusing an Antigravity login or unofficial plugin in a third-party tool remains a Terms of Service violation, signaling a shift toward sanctioned OAuth partner slots."
sources:
  - title: "Use your Google AI Ultra plan in eligible coding agents"
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
    publisher: "Google"
  - title: "Google letting AI Ultra users access Gemini 4 in other coding agents"
    url: "https://9to5google.com/2026/12/09/google-ai-ultra-gemini-agents/"
    publisher: "9to5Google"
---

Google launched a 30-day pilot on 9 December 2026 letting personal Google AI Ultra subscribers use Gemini 4 Carbon, Hydrogen, Neon and Gemini 3.5 Flash-Lite directly inside seven third-party coding agents—including Amp, Vercel's `fx`, OpenCode, OpenClaw, Hermes Agent, `omp` and Pi. The integration runs on a separate monthly allowance through 9 January 2027 and uses an inference-only Google Account login that keeps Gmail, Drive and Cloud Billing out of reach. For developers tired of paying twice—once for a consumer AI subscription and again for raw API tokens inside their preferred terminal harness—this is a welcome break from strict first-party lock-in.

## What happened

In a 9 December blog post authored by Google DeepMind technical staff Seth Odoom and Evan Otero, and detailed further by 9to5Google, Google opened a pilot allowing personal Google AI Ultra subscribers to connect their subscription directly to seven external coding agents. Ultra plans cost $99.99 per month for Ultra 5x and $199.99 per month for Ultra 20x.

The seven eligible tools at launch are Amp, `fx` from Vercel, Hermes Agent, `omp`, OpenClaw, OpenCode and Pi. Eligible subscribers receive a separate monthly usage allowance across Gemini 4 Carbon, Hydrogen, Neon and Gemini 3.5 Flash-Lite that does not eat into their existing quotas in Google Antigravity, Google AI Studio or the Gemini app. Google described Antigravity as remaining "the primary home for your Google AI Ultra plan" for heavy everyday coding.

To connect a supported agent, developers pick "Google AI Ultra plan" instead of "Gemini API key" in the agent's model-provider settings and sign in via a browser flow with a personal `@gmail.com` account. Google emphasized that this OAuth connection grants inference-only permissions: it cannot read Gmail, Google Drive, Google Chat, Gemini app chats, Cloud Billing or Gemini API keys, and users can revoke it anytime from the app or their Google Account settings.

At the same time, Google drew a firm compliance line. Reusing an Antigravity login or an unofficial wrapper plugin inside a third-party app remains against Antigravity's Terms of Service. The pilot runs until 9 January 2027, during which Google plans to collect developer feedback before deciding whether to extend the program or add more partner tools.

## Why it matters

Coding-agent billing has turned into one of the sharpest friction points in developer tools. Engineers increasingly bounce between multiple harnesses—an IDE agent for inline refactors, a CLI agent like OpenCode or Pi for terminal loops, and a hosted tool like Vercel's `fx` for web deploys—while model providers bundle their best economics inside flat-rate personal subscriptions ($100 to $200/month) rather than pay-as-you-go APIs.

That gap drove a wave of gray-market OAuth wrappers and unofficial plugins scraping first-party subscription sessions into external CLIs. Providers pushed back with Terms of Service bans and sudden account suspensions, leaving builders stuck between paying steep per-token API rates—especially after Gemini 4 API prices doubled earlier this month—or abandoning their preferred coding harness.

By carving out an official, separately metered allowance for seven named partners, Google is testing a middle ground: let developers bring a subscription to third-party coding agents without letting arbitrary scrapers abuse unlimited flat-rate compute, and without handing third-party CLIs broad Google account credentials.

## How inference-only OAuth scoping works for coding agents

Giving a local CLI agent access to a model subscription carries two separate risks: runaway billing and over-privileged account access. Google's pilot design addresses both at the authorization boundary:

1. **Narrow OAuth scopes:** Instead of asking for broad Google Cloud IAM permissions or a static `GEMINI_API_KEY` tied to an uncapped billing card, the browser login issues a token restricted exclusively to model inference calls. Even if a malicious plugin or compromised developer laptop steals that token, it cannot touch Gmail, Drive, Cloud Billing or other API keys.
2. **Isolated quota bucket:** Because the external-agent allowance sits in a separate monthly bucket from Antigravity, AI Studio and the Gemini app, a runaway loop in an experimental third-party agent cannot exhaust a developer's primary IDE quota or trigger surprise overage charges on a cloud credit card.
3. **Allowlisted client registry:** Only registered partner agents in Google's eligible list can request the subscription scope, which lets Google enforce rate limits and audit abuse per partner harness while keeping unofficial session-hijacking plugins out of bounds.

This is the same least-privilege direction we are seeing across MCP servers and enterprise agent gateways: short-lived, task-scoped tokens replacing static API keys and shared user sessions.

## My take

I think this is the right commercial and security pattern, and it is long overdue across all three major labs. When Gemini 4 API prices doubled last week, independent engineers and small teams running heavy coding loops immediately felt the squeeze between metered API invoices and $100–$200 flat-rate plans. Letting Ultra subscribers test Gemini 4 inside OpenCode, Amp or Vercel's `fx` legally—without risking an account ban—removes a real papercut.

The security design is actually the best part of this announcement. After covering Salt Labs's MCP OAuth account-takeover research and the MIOU trojanized MCP server campaign over the last week, I am glad to see a major model provider ship an explicitly inference-only OAuth grant that walls off Gmail, Drive and Cloud Billing. Static API keys sitting in `.env` files on laptops running dozens of third-party plugins are an accident waiting to happen.

My one caveat is the fine print: this is a 30-day pilot limited to personal `@gmail.com` accounts, with no published token numbers for the separate allowance and a note that supported apps, models and limits can change. For solo builders experimenting with harnesses, it is great. For engineering teams shipping production client work on Google Workspace accounts, you still need metered enterprise API budgets, clear audit logs and provider-agnostic routing rather than betting team workflows on a temporary consumer pilot.

## What to do about it

**For individual developers on Google AI Ultra:**

- Stop using unofficial Antigravity session wrappers or third-party auth plugins; switch to the official "Google AI Ultra plan" login inside Amp, `fx`, OpenCode, Pi, OpenClaw, `omp` or Hermes Agent before the 9 January 2027 pilot window closes.
- Check your Google Account connected-apps list periodically and revoke any coding agent you stopped testing.
- Use the separate allowance to benchmark Gemini 4 Carbon, Hydrogen and Neon inside your actual terminal workflow without burning your Antigravity quota.

**For engineering teams and tool builders:**

- Do not build team CI or shared developer infrastructure on personal `@gmail.com` subscription pilots; keep production agent runners on scoped service accounts and tracked API keys.
- If you build internal MCP servers or coding-agent integrations, copy Google's auth boundary: issue narrowly scoped, revocable OAuth tokens per tool instead of handing agents broad workspace credentials.

If you're designing scoped tool integrations, auth flows or custom gateways for coding and workflow agents, that is the focus of my [MCP server development work](/hire/mcp-server-development).

## What to watch next

- **9 January 2027 pilot expiration:** Watch whether Google makes third-party coding-agent access permanent, publishes explicit monthly token caps for the separate allowance, and expands eligibility to Google Workspace and Team plans.
- **Partner roster expansion:** Notice that Cursor, Claude Code and Windsurf are not on the initial seven-tool list; watch which major IDEs negotiate official subscription OAuth access next.
- **OpenAI and Anthropic responses:** Both labs also battle unofficial subscription-scraping plugins for Codex and Claude Pro/Max; watch whether Google's isolated-quota pilot pushes competitors to ship official inference-only OAuth for external coding harnesses.
