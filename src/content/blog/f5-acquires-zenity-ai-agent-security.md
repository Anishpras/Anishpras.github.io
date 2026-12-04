---
title: "F5 Buys Zenity for About $700M: Agent Security Moves Into the Network"
description: "F5 is buying AI agent security startup Zenity for about $700 million plus retention equity. What the deal says about where agent controls will live."
category: security
tags:
  - "f5"
  - "zenity"
  - "ai agent security"
  - "acquisitions"
  - "security consolidation"
createdAt: 2026-12-04T13:30:00.000Z
updatedAt: 2026-12-04T13:30:00.000Z
tldr: "F5 agreed on 3 December to buy Zenity, which discovers and controls enterprise AI agents, for about $700 million plus employee retention equity. F5 plans to enforce agent rules inline, in front of the apps, APIs and models agents call, which is where controls are hardest to bypass."
keyTakeaways:
  - "F5 announced on 3 December 2026 that it will acquire Zenity for about $700 million in purchase consideration, plus equity to retain employees. Calcalist reports the total could exceed $900 million."
  - "The deal is funded from cash and a new term loan of up to $500 million, and is expected to close in F5's second quarter of fiscal 2027, subject to regulatory approval."
  - "Zenity sells agent discovery, posture management, runtime detection and inline prevention. F5 will fold it into its AI security platform and enforce agent boundaries in front of apps, APIs and models."
  - "F5 expects about $20 million of revenue from Zenity in fiscal 2027, a sign that agent security is still a small market priced for growth."
  - "Buying a tool doesn't fix agent permissions. Teams still need an agent inventory, scoped credentials and audit trails."
sources:
  - title: "F5 to acquire AI agent security leader Zenity"
    url: "https://www.f5.com/company/news/press-releases/f5-to-acquire-ai-agent-security-leader-zenity"
    publisher: "F5"
  - title: "F5 acquires Israeli AI security startup Zenity in $900 million deal"
    url: "https://www.calcalistech.com/ctechnews/article/hyu3iwf8i"
    publisher: "Calcalist (CTech)"
  - title: "Saying YES to AI, Now Louder"
    url: "https://zenity.io/blog/zenity-joins-f5-securing-ai-everywhere"
    publisher: "Zenity"
---

F5, best known for load balancers and application firewalls, has agreed to buy Zenity, a startup that finds and controls the AI agents running inside companies. The price is about $700 million plus equity to keep staff, which Calcalist reports could take the total above $900 million. The deal says something specific about where agent security is heading: away from dashboards that list agents and towards enforcement in the traffic path, where an agent can't simply route around the control.

## What happened

F5 announced the deal on 3 December 2026. According to its press release, it will pay "approximately $700 million in purchase consideration", on a cash-free, debt-free basis, plus additional equity to retain Zenity's employees. It is funding the purchase with cash and a new senior unsecured term loan of up to $500 million. The deal needs regulatory approval and is expected to close in F5's second quarter of fiscal 2027.

F5 raised its fiscal 2027 revenue growth guidance to 9% to 10%, from 8% to 9%, including about $20 million of revenue from Zenity. It expects Zenity to add at least one percentage point of growth in each of fiscal 2028 and 2029.

Calcalist, which says it first reported the talks, describes Zenity as an Israeli company founded in 2021 by CEO Ben Kliger and CTO Michael Bargury. It has raised about $185 million, including a $125 million Series C in August led by Norwest Venture Partners. Calcalist reports that in August Zenity had more than 230 employees and that Kliger described annual revenue in the "tens of millions of dollars". Kliger confirmed the deal in a post on Zenity's blog on 4 December.

## Why it matters

Most companies now have AI agents they didn't formally approve: Copilot Studio bots built by business teams, coding agents with repository access, assistants connected to CRMs and file stores through MCP. F5's release cites a Cloud Security Alliance survey from April 2026 in which 47% of organisations reported an AI agent security incident in the past year.

Zenity's pitch covers that whole lifecycle. F5 describes its coverage as running "from agent discovery and posture management to real-time detection, inline prevention and response". F5 brings the other half. Its products already sit in front of the apps and APIs that agents call, and the release says F5 will be able to enforce agent boundaries "inline in front of the apps, APIs, and models that agents use."

That combination makes sense. Discovery tools tell you an over-privileged agent exists. An inline control can stop that agent's request before it reaches the payroll API.

## How agent security tools work

Agent security products generally do four jobs:

1. **Discovery:** find every agent, which platform it runs on, who built it and what it connects to.
2. **Posture:** check its configuration. Does it have broad permissions? Does it act with a shared human login? Can it reach sensitive data it doesn't need?
3. **Runtime detection:** watch what the agent actually does and flag unusual behaviour, such as a sudden bulk export or a tool call after reading an untrusted document.
4. **Prevention:** block or modify the action before it happens.

The first two can be done through platform APIs. The last two need to see the traffic, either through hooks inside each agent platform or a proxy in the network path. F5 owns the second option at very large scale, which is why this deal fits.

## My take

I think this is a sensible deal, and the price tells you how early the market is. Paying about $700 million for a business F5 expects to add around $20 million in revenue next year is a bet on growth, not on current sales. Calcalist lists smaller deals in the same space, including CalypsoAI and SurePath AI. Consolidation into the big security and networking vendors is now the default path for these startups.

But I'd push back on any team that reads this as "buy a product and the agent problem is solved." Most of the agent incidents I've seen discussed came from basic design choices: agents sharing a human's credentials, tools that can't be safely retried, and logs too thin to reconstruct what happened. An inline control can only enforce a policy you've written, and writing it requires knowing what each agent is supposed to do.

There is also a real benefit to enforcement outside the model. We saw it this week with a prompt-injected pentest agent: telling the model to behave didn't hold, but container and network boundaries did. Controls in the traffic path don't depend on the model's judgement, and that's the right architecture.

## What to do about it

**For security and platform teams:**

- Build an inventory of every agent, its owner, its credentials and the systems it touches before you evaluate tools. You'll need it anyway.
- Give each agent its own scoped identity. Don't let agents act with a human employee's full login.
- Decide where enforcement lives. If you already route API traffic through a gateway, that's a natural place for agent rules.
- Keep audit logs that record which agent made each call, on whose behalf and with what input.

If you're shipping agents with tool access and want a review of their permissions, blast radius and logging, that's the [AI agent security review](/hire/ai-security) I do for teams.

**For current Zenity and F5 customers:** ask about roadmap and pricing changes before your next renewal, and how Zenity's support for non-F5 environments will continue.

**For founders in AI security:** the exit path is clear, but so is the bar. Buyers want products that can enforce, not just report.

## What to watch next

- **Regulatory approval and closing**, expected in F5's fiscal second quarter of 2027.
- **Integration details.** Whether Zenity stays usable without F5's traffic products, or becomes a feature of the F5 platform.
- **Rival responses.** Expect other networking and security vendors to buy or build agent discovery and runtime control.
- **Pricing models.** Whether agent security is priced per agent, per call or per protected app will shape how widely companies adopt it.
