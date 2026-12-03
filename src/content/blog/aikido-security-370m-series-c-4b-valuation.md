---
title: "Aikido Raises $370M at $4B: The Money Is Moving From Finding to Fixing"
description: "Belgian security startup Aikido raised a $370M Series C at a $4B valuation, ten months after hitting $1B. The bet is on agents that ship fixes, not more alerts."
category: startups
tags:
  - "aikido security"
  - "application security"
  - "funding"
  - "devsecops"
  - "ai agents"
createdAt: 2026-12-03T12:34:00.000Z
updatedAt: 2026-12-03T12:34:00.000Z
tldr: "Aikido Security raised $370M at a $4B valuation, led by PSG, ten months after a $60M round at $1B. Investors are paying for automated remediation across code, cloud and endpoints, but revenue figures remain undisclosed."
keyTakeaways:
  - "Aikido raised a $370M Series C at a $4B valuation on 3 December 2026, led by existing investor PSG Equity, with ADIA, Headline, Macquarie Capital Venture Capital and Teachers' Venture Growth joining."
  - "The valuation is four times the $1B set by its $60M Series B, led by DST Global, in January 2026."
  - "Aikido says revenue grew fivefold since the Series B and headcount is above 400, with plans for more than 700 in 2027. It has not published absolute revenue."
  - "The pitch has shifted from detecting vulnerabilities to agents that write, test and deploy fixes, which raises the bar for change control and audit trails."
  - "For buyers, a single code-to-cloud platform cuts tool sprawl but concentrates risk in one vendor and one set of automated changes to production."
sources:
  - title: "Aikido Raises $370M Series C at a $4B Valuation"
    url: "https://www.aikido.dev/blog/funding-series-c"
    publisher: "Aikido Security"
  - title: "Aikido Security's Valuation Climbs to $4B With $370M Funding Round"
    url: "https://www.securityweek.com/aikido-securitys-valuation-climbs-to-4b-with-370m-funding-round/"
    publisher: "SecurityWeek"
  - title: "Aikido's $370 million raise backs a push to get security fixes into production faster"
    url: "https://www.helpnetsecurity.com/2026/12/03/aikido-security-370-million-funding/"
    publisher: "Help Net Security"
  - title: "Belgium's Aikido Security raises $370M at $4B valuation for AI cyber defence"
    url: "https://thenextweb.com/news/aikido-security-370m-series-c-4-billion"
    publisher: "The Next Web"
  - title: "Belgian cybersecurity firm Aikido raises $370M at $4B valuation, expands in Asia"
    url: "https://technode.global/2026/12/03/belgian-cybersecurity-firm-aikido-raises-370m-at-4b-valuation-expands-in-asia/"
    publisher: "TNGlobal"
  - title: "Aikido Security Raises $60M at a $1B valuation"
    url: "https://www.aikido.dev/blog/aikido-funding-series-b"
    publisher: "Aikido Security"
---

Aikido Security, a security company from Ghent in Belgium, raised $370 million at a $4 billion valuation on 3 December 2026, ten months after it became a unicorn. The money is a bet on one idea: that the scarce thing in security is no longer finding vulnerabilities but getting fixes shipped, and that AI agents can do the shipping. I think the idea is right. I'm less sure anyone outside the company can yet tell whether the price is.

## What happened

Aikido announced a $370M Series C at a $4B valuation in a post by co-founder Madeline Lawrence. SecurityWeek, Help Net Security and The Next Web all report the same terms. PSG Equity, already an investor, led what Help Net Security and TNGlobal describe as a pre-emptive round. New investors are a subsidiary of the Abu Dhabi Investment Authority (ADIA), Headline, Macquarie Capital Venture Capital, and Teachers' Venture Growth, the late-stage arm of the Ontario Teachers' Pension Plan.

The jump is steep. In January 2026 Aikido raised a $60M Series B at a $1B valuation, led by DST Global. The Next Web puts total funding at roughly $455M since the company was founded in 2022.

The numbers Aikido has shared:

- **Revenue:** grown fivefold since the Series B, per SecurityWeek and Help Net Security. No absolute figure.
- **Customers:** more than 200,000 teams according to press coverage, with Revolut, Deel, Oura, Runway, Lovable and Toyota named. In January the company said 100,000+.
- **People:** over 400 now, up from 180 at the Series B, with plans to pass 700 in 2027.
- **Asia Pacific:** about one in ten customers, per TNGlobal, with a plan to double the regional team in six months.

The money goes to enterprise cloud and endpoint security, including what press coverage describes as self-healing infrastructure that repairs cloud weaknesses as they appear. Since the Series B Aikido also launched Noon, a workforce product aimed at AI-driven phishing, deepfakes and staff use of unapproved AI tools.

## Why it matters

The product story has moved. SecurityWeek lists what the platform covers: software composition analysis (checking open-source dependencies), static and dynamic code testing, secrets detection, malware scanning for packages, cloud posture management, container and infrastructure-as-code scanning, a runtime firewall and AI-driven penetration testing. That is a long list, and most of it existed as separate products five years ago.

What is new is the last step. Aikido says its agents write the patch, test for regressions and deploy to production. CEO and CTO Willem Delbare put it bluntly to Help Net Security: "The bottleneck is getting fixes into production." He also told SecurityWeek that the industry "spent 20 years fine-tuning vulnerability detection."

The timing argument is about speed on both sides. Help Net Security and The Next Web cite two critical PHP flaws disclosed in October that, by Aikido's count, drew tens of thousands of exploit attempts within 45 minutes. If attackers move in minutes and a human patch cycle takes weeks, the gap is the product. PSG's Matthieu Sagnier told TNGlobal that "AI is increasing cyber risk, urgency and spend", and that last word is the one investors care about.

There is also a supply side. In its Series B post Aikido wrote that "AI-generated code is the norm." More code, written faster, by tools that don't remember why a dependency was pinned, means more findings per engineer. Detection scales with compute. Fixing has scaled with headcount. Whoever breaks that link gets the budget.

## How developer-first security platforms make money

Aikido started with a freemium, developer-led model, according to its Series B post. Engineers sign up, connect a repository and get results without a sales call. That keeps acquisition cost low and explains the large team count: a free or cheap tier inflates "teams" while a smaller number of paying companies carry revenue.

The money comes from expansion. Once a platform sits in your repositories, cloud accounts and CI pipeline (the automated build-and-test system), adding another module is a configuration change, not a procurement process. Each new module raises spend per customer without new acquisition cost. That is why these companies keep widening the product: the scanner is the wedge, and the platform is the margin.

AI agents change the cost side. Scanning is cheap. Writing, testing and deploying a fix costs model inference and compute per finding. If a customer has thousands of open issues, auto-remediation is a real cost line for the vendor, and pricing has to cover it. Aikido has not published pricing for its agent features in the material I read, so I can't say how that balances.

## My take

I think the thesis is correct, and I'd rather fund remediation than another dashboard. At Assistable AI we went from roughly $50K a month to under $8K partly by owning more of the stack ourselves, and the lesson carries over: every handoff between tools or teams is where work stalls. Aikido's own post says "essentially every security tool passes the problem to another tool or team." That is an accurate description of most security programmes I've seen.

But a fivefold revenue claim without a base number tells me little. Five times a small number is still a small number, and a $4B price on an undisclosed revenue base is a statement of belief, not a multiple anyone can check. Pre-emptive rounds, where an existing investor offers terms before a company goes to market, tend to say more about investor conviction than about price discovery.

The part I'd watch most closely is autonomous deployment. An agent that pushes a patch to production is a change-management system, and it needs the same things I'd demand of any agent that takes actions: idempotent retries, a clear record of what it changed and why, and a way to roll back. I've written about [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout) for exactly this reason. A fix agent that times out mid-deploy and retries blindly can do more damage than the bug it was fixing.

On consolidation, this is the startup version of the [CrowdStrike and Zscaler deal](/blog/crowdstrike-zscaler-security-consolidation): fewer vendors, more surface each. It is cheaper to run and harder to leave.

## What to do about it

**For builders shipping lots of AI-written code:** measure your time from finding to fix, not your number of findings. If a tool can't shorten that, it is adding noise.

**For teams evaluating auto-remediation:** start with pull requests, not direct deploys. Require that every agent change has a linked finding, a test result and a revert path. Check what code and cloud data the vendor's agents can read, and where model calls are processed.

**For security leads consolidating tools:** before replacing five scanners with one platform, write down export rights for findings and history, and price each module separately so a bundle discount doesn't hide what you'd pay to leave.

## What to watch next

- **A disclosed revenue number.** If Aikido or a credible outlet publishes annual recurring revenue, the $4B can finally be judged as a multiple.
- **Pricing for agent fixes.** Whether remediation is metered per fix, per seat or bundled will show who absorbs inference cost.
- **An incident caused by an auto-fix.** The first public outage blamed on an autonomous patch, at any vendor, will shape how enterprises configure these tools.
- **Acquisitions.** Aikido says it already recruits by acquiring CTO-led teams. With $370M in hand, watch for bigger deals in cloud and endpoint security.
