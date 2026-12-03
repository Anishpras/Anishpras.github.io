# Daily posts runbook

Five posts a day, one per run, published to `main` about 2.5 hours apart from a Claude Code session in this repo. Each run is started by a session reminder at one of these slots (IST):

| Slot | Time (IST) | createdAt (UTC) |
| ---- | ---------- | --------------- |
| 1/5  | 09:00      | 03:30           |
| 2/5  | 11:30      | 06:00           |
| 3/5  | 14:00      | 08:30           |
| 4/5  | 16:30      | 11:00           |
| 5/5  | 19:00      | 13:30           |

The goal of the blog is to bring the right readers to the freelance services on `/hire`. Every post has to sit in one of Anish's service areas.

## 1. Check what's already covered

- Work out the slot from the current time (the latest slot whose time has passed). If `git log --oneline -10` already has `Daily analysis: <today> (<n>/5)` for that slot, stop.
- List today's posts and the last 10 days of titles in `src/content/blog/` so no story is repeated and no topic area is used twice today if another area has news.

## 2. Pick one story

Search the news from the last 36 hours. Rank by real-world impact on people who build or buy AI products (money, users, regulation, what builders must change), not social-media noise.

The story must fall in one of these topic areas:

| Topic area                                                                                                                             | Category                       | Service page to link                                        |
| -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------- |
| AI agents and voice AI (agent platforms, voice/chat agents, LLM releases and pricing as they affect agent builders, agent reliability) | `ai`                           | `/hire/voice-ai-agents`                                     |
| AI security and privacy (agent and LLM security incidents, prompt injection, credential leaks, encryption, privacy rules for AI)       | `security`                     | `/hire/ai-security`                                         |
| Developer tools, MCP and APIs (coding agents, MCP, SDKs, Next.js/React/Node, developer platforms)                                      | `developer-tools`              | `/hire/mcp-server-development` or `/hire/nextjs-full-stack` |
| AI cost and infrastructure (inference pricing, GPUs and cloud for AI, unit economics, AI infrastructure funding)                       | `ai`, `hardware` or `startups` | `/hire/ai-cost-reduction`                                   |

Out of scope: general fintech, payments, stablecoins, consumer gadgets, space, and policy that isn't about AI or security. Founder/CTO-level stories about AI startups may link `/hire/fractional-cto`.

The story must be confirmable by at least two independent reputable sources (company or regulator releases, Reuters, Bloomberg, FT, WSJ, CNBC, AP, The Verge, TechCrunch, BleepingComputer, and similar). Roundup and aggregator sites don't count.

## 3. Write

1. Verify the story from the sources. If the core can't be confirmed by two reputable sources, drop it and pick another. Leave out unconfirmed sub-claims.
2. Follow `scripts/daily-blog/voice.md` exactly: first-person Anish, only his listed facts, the six H2 sections, 900–1,400 words, no H1, no sources section in the body.
3. In `## What to do about it`, link once to the matching service page from the table above, worded naturally (for example: "If you're running voice agents in production, this is the kind of review I do for teams: [voice AI agent development](/hire/voice-ai-agents)."). One link, no sales pitch.
4. Save `src/content/blog/<kebab-slug>.md` with this frontmatter:

```yaml
---
title: "45–75 char specific headline"
description: "120–160 chars"
category: ai | security | developer-tools | startups | hardware
tags:
  - "lowercase tag"
createdAt: <today>T<slot UTC time>.000Z
updatedAt: <today>T<slot UTC time>.000Z
tldr: "1–2 sentences, under 280 chars"
keyTakeaways:
  - "3–5 concrete takeaways"
sources:
  - title: "Exact article title"
    url: "https://..."
    publisher: "Publisher"
---
```

Sources: 2–6, all actually opened, from at least 2 different sites, most authoritative first.

## 4. Review and publish

Use Node 24: `export PATH=~/.nvm/versions/node/v24.19.0/bin:$PATH`.

1. `node scripts/validate-posts.ts` must pass. It checks word count, sources, required sections and banned phrases; for posts from 2026-12-04 on, it also checks the category and the `/hire/...` link.
2. Read the post if it names private individuals or allegations: every claim must be attributed, with denials included.
3. `pnpm build` must succeed.
4. Commit `Daily analysis: <YYYY-MM-DD> (<n>/5)` with a one-line summary (`- <category>: <story>`), push to `main`, and confirm the Vercel deploy succeeds and the new URL returns 200.
