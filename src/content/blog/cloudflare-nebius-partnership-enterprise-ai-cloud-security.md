---
title: "Cloudflare and Nebius Bake Edge Security Into the AI Cloud Console"
description: "Cloudflare and Nebius are integrating WAF, DDoS protection, API security and global load balancing into the Nebius console. What it means for AI cloud teams."
category: hardware
tags:
  - "cloudflare"
  - "nebius"
  - "ai infrastructure"
  - "gpu cloud"
  - "api security"
createdAt: 2026-12-08T11:00:00.000Z
updatedAt: 2026-12-08T11:00:00.000Z
tldr: "Cloudflare and Nebius announced on 8 December 2026 a native integration putting Cloudflare's WAF, DDoS protection, API security and global load balancing into the Nebius console and API. Neither company disclosed pricing or a launch date."
keyTakeaways:
  - "Cloudflare and Nebius announced on 8 December 2026 a native integration bringing Cloudflare's application security and global load balancing into the Nebius AI cloud console and API."
  - "The toolkit covers four capabilities: global load balancing with health checks, application-layer DDoS protection, a web application firewall (WAF) and API security."
  - "Nebius already uses Cloudflare to protect its own platform; the partnership extends those controls to enterprises hosting AI workloads on Nebius Cloud."
  - "Neither company disclosed financial terms, customer pricing or a launch timeline, leaving teams unable to compare native billing against buying Cloudflare directly."
  - "Edge rate limiting and Layer 7 filtering protect GPU inference margins by dropping abusive requests before they consume compute."
sources:
  - title: "Cloudflare and Nebius partner to simplify and secure AI production for enterprises"
    url: "https://nebius.com/newsroom/cloudflare-and-nebius-partner-to-simplify-and-secure-ai-production-for-enterprises"
    publisher: "Nebius"
  - title: "Cloudflare partners with Nebius to secure AI applications on the Nebius cloud"
    url: "https://siliconangle.com/2026/12/08/cloudflare-partners-with-nebius-to-secure-ai-applications-on-the-nebius-cloud/"
    publisher: "SiliconANGLE"
  - title: "Cloudflare partners with Nebius to secure enterprise AI in production"
    url: "https://cryptobriefing.com/cloudflare-nebius-partnership-enterprise-ai-security/"
    publisher: "Crypto Briefing"
---

Cloudflare and Nebius announced a partnership on 8 December 2026 to build Cloudflare's web application firewall (WAF), application-layer distributed denial-of-service (DDoS) protection, application programming interface (API) security and global load balancing straight into the Nebius console and API. Neither company disclosed pricing or a launch date. Even with those blanks, the deal highlights a real gap for specialist artificial intelligence (AI) clouds: raw graphics processing unit (GPU) capacity is easy to rent, while keeping production inference fast, available and affordable requires a global edge layer in front of it.

## What happened

Cloudflare, Inc. (NYSE: NET) and Amsterdam-headquartered Nebius Group N.V. (Nasdaq: NBIS) announced the agreement on 8 December 2026 from San Francisco and Amsterdam. According to Nebius's press release, the companies will build a native integration exposing Cloudflare's application security and delivery services directly inside the Nebius Cloud console and API.

Nebius already uses Cloudflare to protect its own platform. The partnership extends those controls to customers hosting AI workloads on Nebius Cloud, letting teams manage edge protection alongside compute without a separate vendor contract.

The toolkit covers four areas:

- **Global load balancing:** traffic routing and automated health checks across regional deployments, redirecting traffic to keep endpoints available.
- **Application-layer DDoS protection:** defense against abusive request floods aimed at AI services.
- **Web application firewall (WAF):** request inspection to block malicious payloads and common web exploits.
- **API security:** protections for the endpoints users and automated agents call to reach hosted models.

"AI is moving out of the lab and into the products and workflows that people, and more and more agents, rely on every day," said Stephanie Cohen, Cloudflare's Chief Strategy Officer. Marc Boroditsky, Nebius's Chief Revenue Officer, said combining the platforms lets enterprise teams spend less time assembling services and ship products faster.

SiliconANGLE notes that Nebius has operated under its current name since 2024, after the Dutch parent of Russian search company Yandex sold Yandex's Russian businesses. In September 2025, Nebius signed a deal worth up to $19.4 billion with Microsoft to supply GPU capacity from a new data center in Vineland, New Jersey. Cloudflare reported 39% third-quarter revenue growth in November 2026, when co-founder and CEO Matthew Prince framed it as the development platform for the AI-powered internet. Crypto Briefing notes both companies' stocks rose in November 2026 following strong earnings and rising demand for AI cloud infrastructure.

Both SiliconANGLE and Crypto Briefing report that neither company disclosed financial terms, customer pricing or an availability date.

## Why it matters

Specialist GPU clouds won early traction by competing on hardware access and hourly compute rates. That works well for model training and batch jobs, where traffic stays internal and predictable.

Customer-facing AI apps and agents behave differently. Public inference endpoints take spiky traffic across regions, operate under tight latency budgets and break downstream workflows when a regional cluster degrades. Major hyperscalers already bundle load balancing, DDoS defense, WAF rules and API controls inside one console and one invoice. Specialist AI clouds have mostly left engineering teams to stitch those pieces together through external vendors.

Embedding Cloudflare natively narrows that gap without forcing Nebius to spend years building a global edge network. For Cloudflare, the payoff is distribution: placing its security and routing stack inside another AI cloud's default API puts Cloudflare at the front door of production inference traffic.

Unit economics remain the open question. Until pricing is public, buyers cannot tell whether native billing offers a clean pass-through rate or adds a reseller markup over buying Cloudflare directly.

## How edge protection works in front of an AI cloud

Placing an edge network ahead of GPU-hosted services changes how traffic is handled before it ever reaches a model server. Each capability in the Nebius and Cloudflare bundle targets a specific failure mode.

**Global load balancing and health checks** sit first in the request path. The edge network monitors backend inference clusters across regions and sends requests to healthy deployments, rerouting traffic automatically if a region degrades. For latency-sensitive apps such as real-time voice or interactive agents, fast failover stops regional blips from cascading into timeouts.

**Application-layer DDoS protection** filters Layer 7 floods composed of valid-looking Hypertext Transfer Protocol (HTTP) requests rather than raw bandwidth saturation. Serving a cached web page costs fractions of a cent; serving a GPU inference request burns real compute. Dropping abusive traffic at the edge stops an attack from becoming both an outage and a runaway compute bill.

**A web application firewall (WAF)** inspects headers, parameters and payloads against security rules to block malformed inputs, scanners and exploit attempts before they reach application servers.

**API security** enforces authentication, schema validation and rate limits on machine-to-machine endpoints. Because AI apps and agents mostly talk over structured APIs, strict edge rate limits stop broken retry loops or stolen keys from hammering backend GPUs.

Managing all four inside the Nebius console and API lets teams provision compute and attach edge rules in one workflow.

## My take

I think this is a smart architectural move for Nebius, and I expect rival GPU clouds to sign similar edge partnerships. Cheap GPU hours are a thin moat once enterprises move from training runs to always-on inference. Having built and run an omnichannel AI agent platform across voice, SMS, WhatsApp and web chat, I know production incidents rarely stay inside the model weights. They happen at the perimeter: retry storms hitting a degraded region, abusive callers draining inference capacity and brittle glue between vendors.

I am still skeptical of any cloud integration announced without pricing or a ship date. Partner console integrations often launch with a narrow slice of the underlying tool's controls. Once a team needs custom rate limits, detailed request logs or fine-grained WAF rules, it often ends up back inside the underlying vendor's standalone dashboard anyway.

Cost per served request is the real test. When I helped cut our AI platform's operating bill from roughly $50K a month to under $8K a month, the gains came from cutting unnecessary vendor layers and checking what each component paid back. Edge DDoS filtering and API rate limiting earn their keep fast on GPU workloads because every blocked bot request is inference you never pay for. If Nebius prices this near direct Cloudflare rates, teams will use it. If it adds a heavy markup, engineers will wire Cloudflare directly on their own account.

## What to do about it

**For teams already running on Nebius:** Do not wait on an unscheduled integration to guard public inference endpoints. You can put Cloudflare or another WAF and rate limiter in front of Nebius deployments directly today. Once the native option ships, compare its pricing, configurable rule depth and log access against a direct account before switching.

**For platform and AI infrastructure engineers:** Treat API rate limiting and Layer 7 filtering as cost controls alongside security. Put per-tenant quotas, payload checks and automated failover in front of every GPU-backed endpoint so a traffic spike or broken client loop cannot run up your compute bill. If you are reviewing how compute, edge layers and vendor sprawl affect your cost per task, that is the work I do through [AI infrastructure cost reduction](/hire/ai-cost-reduction).

**For engineering leaders evaluating specialist GPU clouds:** Compare the full production stack against hyperscalers, including networking, load balancing, DDoS defense, observability and the engineering hours required to maintain separate control planes.

## What to watch next

- **Launch date and initial scope:** Watch when Cloudflare controls appear in the Nebius console and API, and which regions support automated failover at launch.
- **Pricing structure:** Watch whether edge services are bundled into Nebius tiers, billed near standard Cloudflare rates or marked up enough to push teams back to direct contracts.
- **Configuration parity:** Watch how much of Cloudflare's WAF, API security and routing controls are exposed through the Nebius API versus locked behind defaults.
- **Competitor responses:** Watch whether rival specialist AI clouds announce comparable native edge partnerships to narrow the production-operations gap with hyperscalers.
