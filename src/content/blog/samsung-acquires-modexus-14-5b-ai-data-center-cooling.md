---
title: "Samsung Buys Modexus for $14.5B: AI Infrastructure Hits a Thermal Wall"
description: "Samsung agreed to acquire data center cooling maker Modexus Solutions for $14.5B in cash, South Korea's largest overseas takeover, as AI racks heat up."
category: hardware
tags:
  - "samsung"
  - "modexus"
  - "data center cooling"
  - "ai infrastructure"
  - "hardware"
createdAt: 2026-12-10T08:30:00.000Z
updatedAt: 2026-12-10T08:30:00.000Z
tldr: "Samsung Electronics agreed to acquire US cooling maker Modexus Solutions for $14.5B in cash ($267.35/share, an 87% premium) to pair with FläktGroup in AI data center cooling. The deal shows power and thermal infrastructure—not just GPUs—now dictate AI compute costs."
keyTakeaways:
  - "Samsung Electronics signed a definitive agreement on 9 December 2026 to acquire Modexus Solutions (NYSE: MOD) for an equity value of roughly $14.5 billion in cash ($267.35 per share, an 87% premium), plus $867 million in Modexus debt."
  - "The deal is South Korea's largest-ever overseas acquisition, unanimously approved by both boards, and is expected to close in mid-2027 pending two-thirds Modexus shareholder approval and regulatory clearance."
  - "Headquartered in Racine, Wisconsin with over 9,000 employees and 29 manufacturing sites across 10 countries, Modexus supplies air cooling, liquid cooling and chillers to major North American hyperscalers."
  - "Pairing Modexus in North America with Samsung's European platform FläktGroup gives Samsung a global AI data center thermal portfolio while reducing reliance on cyclical memory chips."
  - "Paying an 87% premium for a century-old thermal company confirms that cooling capacity, grid power and physical buildout—not just silicon supply—are setting the price floor for AI compute through 2030."
sources:
  - title: "Samsung Electronics To Acquire Modexus Solutions, Expanding AI Data Center Cooling Solutions for Future Growth"
    url: "https://news.samsung.com/global/samsung-electronics-to-acquire-modexus-solutions-expanding-ai-data-center-cooling-solutions-for-future-growth"
    publisher: "Samsung Global Newsroom"
  - title: "Samsung agrees to acquire Modexus for $14.5 billion in cooling push"
    url: "https://datacenters.economictimes.indiatimes.com/news/energy-cooling-sustainability/samsung-agrees-to-acquire-modexus-for-14-5-billion-in-cooling-push/136608832"
    publisher: "ETDatacenters (Bloomberg report)"
---

Samsung Electronics agreed on 9 December 2026 to acquire US thermal-management maker Modexus Solutions for approximately $14.5 billion in cash—an 87% premium and the largest overseas takeover in South Korean corporate history. Modexus builds heavy-duty air cooling, liquid cooling and chillers for major North American hyperscalers, and Samsung plans to pair it with its European platform FläktGroup to form a global AI data center cooling business. When one of the world's largest semiconductor manufacturers spends $14.5 billion on chillers and liquid loops, it tells builders something blunt: cooling and power infrastructure now govern the real cost floor of AI compute.

## What happened

Samsung Electronics announced a definitive agreement to purchase 100% of Racine, Wisconsin-based Modexus Solutions (NYSE: MOD) for $267.35 per share in cash, representing an equity value of about $14.5 billion. According to Bloomberg reporting carried by ETDatacenters, the offer prices Modexus at an 87% premium and includes $867 million of existing Modexus debt. JPMorgan Chase advised Samsung, while Barclays advised Modexus.

Both boards unanimously approved the transaction. Closing is scheduled for mid-2027, subject to approval from holders of at least two-thirds of Modexus's outstanding shares and customary regulatory clearances. Once closed, Modexus will operate as a wholly owned, standalone subsidiary under its existing management team, keeping its Wisconsin headquarters and global facilities.

Founded in 1916, Modexus employs more than 9,000 people and runs 29 manufacturing sites across 10 countries spanning North America, Europe and Asia. Its portfolio spans commercial HVAC, chillers, and air and liquid cooling systems tailored for North American hyperscalers and data center operators.

Samsung President and CEO TM Roh, who leads the company's Device eXperience (DX) Division, framed the acquisition as a core growth engine complementing Samsung's European cooling business, FläktGroup. ETDatacenters noted the deal also helps Samsung diversify revenue beyond cyclical memory chips while expanding its DX Division across HVAC, robotics and medical technology.

## Why it matters

Earlier this week, Bloomberg Intelligence slashed its 2027–2030 AI neocloud capital expenditure forecast by roughly 40%—from $1.27 trillion to $754.8 billion—citing financing costs, permitting delays and physical power constraints. Samsung's $14.5 billion check for Modexus sits on the exact same supply curve from the opposite side.

Modern GPU racks pack far more thermal density than traditional cloud servers. You can sign a multi-billion-dollar accelerator contract tomorrow, but those GPUs sit idle in a warehouse unless you have transformers, utility interconnects, industrial chillers and liquid cooling distribution units ready to move megawatts of heat out of the hall.

That bottleneck has shifted pricing power away from commodity servers toward specialized physical-infrastructure vendors with North American factories and hyperscaler qualification already in place. Paying an 87% cash premium is Samsung acknowledging that building 29 factories and winning hyperscaler thermal qualifications from scratch would take too long to catch the current AI buildout cycle.

## How AI data center liquid and hybrid cooling works

Traditional enterprise data centers relied on air cooling: raised floors pushed chilled air from computer room air handlers across server racks, and fans exhausted warm air into hot aisles. As AI accelerator racks climbed past tens of kilowatts per cabinet, air alone stopped carrying heat away fast enough without burning huge amounts of fan and chiller electricity.

Modern AI facilities rely on a multi-stage thermal chain where companies like Modexus operate:

1. **Direct-to-chip liquid cooling:** Cold plates sit directly on top of GPUs and CPUs, circulating coolant through closed loops to pull heat off the silicon far more efficiently than air.
2. **Coolant distribution units (CDUs) and rear-door heat exchangers:** Rack- and row-level heat exchangers transfer heat from server liquid loops into the building's facility water loop while air handlers cool the remaining components (memory, NICs, power supplies).
3. **Industrial chillers and heat rejection:** Large chillers and dry coolers outside the data hall dump that accumulated thermal load into the atmosphere while minimizing water use and Power Usage Effectiveness (PUE) overhead.

Every extra dollar spent building, powering and cooling a megawatt of GPU capacity gets amortized straight into the hourly GPU rental rate and per-token API price that software teams pay.

## My take

I read an 87% cash premium for a 110-year-old Wisconsin thermal manufacturer as the clearest reality check yet on AI unit economics. Software founders love assuming inference costs will drop to near zero every 12 months like Moore's Law on autopilot. In reality, even as models get smarter and smaller—like Meta's Muse Ember 1.1 cutting token rates yesterday—the physical floor underneath cloud compute is constrained by concrete, copper, grid power and chillers, and those assets are getting more expensive, not cheaper.

For Samsung, the strategy is disciplined. Memory pricing swings wildly across cycles, and Samsung has watched rivals capture huge margins in AI accelerators. Owning FläktGroup in Europe and Modexus in North America turns Samsung into an unavoidable physical-infrastructure supplier for hyperscalers regardless of whether a given data center runs Nvidia GPUs, AMD accelerators or custom cloud ASICs.

For AI product teams, the takeaway is practical: do not build a business model that only turns profitable if GPU cloud prices fall another 80% next year. Physical buildout lead times—especially cooling and power—create supply pockets where regional GPU capacity stays tight and hyperscalers defend their margins. When I cut Assistable AI's operating costs from roughly $50K/month to under $8K/month, none of those savings waited on cheaper data centers; they came from moving expensive no-code glue in-house and matching each task to the right compute tier.

## What to do about it

**For AI founders and engineering leads:**

- Stress-test your gross margins assuming inference and GPU prices stay flat over the next 12 to 18 months instead of counting on automatic hardware deflation.
- Track cost per completed customer outcome—per resolved support ticket, per booked voice call or per merged pull request—so infrastructure cost shifts show up immediately in product telemetry rather than as a surprise quarterly cloud bill.
- Keep your inference stack portable across regions and model sizes so regional capacity crunches or price hikes do not trap your product on one expensive tier.

If your cloud or AI API bills are squeezing margins and you want a concrete plan to cut compute overhead without hurting quality, that is the focus of my [AI cost reduction engineering](/hire/ai-cost-reduction).

**For infrastructure and enterprise cloud buyers:**

- Ask neocloud and colocation vendors explicitly about cooling readiness and delivery lead times when signing multi-year GPU reservations; silicon allocation without commissioned chillers and power delivers zero usable capacity.

## What to watch next

- **Mid-2027 closing and antitrust review:** Watch whether US or European competition regulators scrutinize the combination of Modexus and FläktGroup in hyperscaler data center cooling ahead of the mid-2027 target close.
- **More industrial M&A from chipmakers:** Samsung just spent $14.5 billion on thermal hardware; watch whether other semiconductor and server giants move to acquire power-distribution, switchgear or liquid-cooling manufacturers in 2027.
- **PUE and cooling costs in hyperscaler capex:** As liquid-cooled racks become standard across 2027 builds, watch whether hyperscalers pass higher facility depreciation into reserved GPU pricing or absorb it to win enterprise AI share.
