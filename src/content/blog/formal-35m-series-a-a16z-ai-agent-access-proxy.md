---
title: "Formal Raises $35M From a16z for an AI Agent and MCP Access Proxy"
description: "Formal raised a $35M Series A led by Andreessen Horowitz to put a least-privilege network proxy between AI agents, MCP tools, and enterprise databases."
category: developer-tools
tags:
  - "formal"
  - "mcp"
  - "ai agents"
  - "access control"
  - "developer tools"
createdAt: 2026-12-08T08:30:00.000Z
updatedAt: 2026-12-08T08:30:00.000Z
tldr: "Formal raised a $35M Series A led by Andreessen Horowitz to enforce least-privilege access for AI agents, MCP servers, and databases at the network layer. Putting credential injection and policy checks in a proxy takes trust out of the agent itself."
keyTakeaways:
  - "Formal announced a $35 million Series A on 8 December 2026 led by Andreessen Horowitz, with Thrive Capital, Y Combinator, and Definition Capital, bringing total funding to about $40 million."
  - "Its architecture puts enforcement outside the agent across three components: an Endpoint forward proxy, a Connector reverse proxy, and a central Control Plane."
  - "The proxy injects credentials on supported connections, masks sensitive fields, and controls which Model Context Protocol (MCP) servers and skills an agent may call."
  - "Formal says it secures billions of daily requests for customers including Cursor, Notion, Asana, and Mercury, with Cursor running roughly 600,000 sessions a week through it."
  - "Network proxies reduce credential leaks, but teams still need to measure inline latency, blocked-call retries, and redaction trade-offs in production."
sources:
  - title: "A crypto wunderkind raised $35M from a16z, Thrive to solve AI's fundamental cybersecurity problem"
    url: "https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/"
    publisher: "TechCrunch"
  - title: "Formal raises $35M from a16z to limit what AI agents can access"
    url: "https://thenextweb.com/news/formal-35m-series-a-a16z-ai-agent-access-controls"
    publisher: "The Next Web"
  - title: "Formal Raises $35M Series A to Expand AI Agent Access Controls"
    url: "https://www.unite.ai/formal-raises-35m-series-a-to-expand-ai-agent-access-controls/"
    publisher: "Unite.AI"
---

Formal announced on 8 December 2026 that it raised a $35 million Series A led by Andreessen Horowitz to put a programmable, least-privilege proxy between AI agents, Model Context Protocol (MCP) tools, and enterprise databases. The round brings total funding to about $40 million for the 23-person San Francisco startup, which says it secures billions of daily requests for customers including Cursor, Notion, Asana, and Mercury. For teams connecting agents to production data, the deal signals a practical architectural shift: stop trusting agents to police their own permissions, and enforce access rules in the network path instead.

## What happened

Formal disclosed the $35 million Series A on Tuesday, 8 December 2026. According to TechCrunch, Andreessen Horowitz general partner Zane Lackey—formerly Chief Information Security Officer (CISO) of Etsy and co-founder of Signal Sciences, acquired by Fastly for $775 million in 2020—led the round, joined by Thrive Capital, Y Combinator, and Definition Capital.

Founder and Chief Executive Officer (CEO) Mokhtar Bacha told TechCrunch the raise brings total funding to about $40 million. Founded in 2023 and out of stealth in November 2024, Formal is led by Bacha, a 26-year-old self-taught French developer hired by Ethereum co-founder Joseph Lubin at ConsenSys at age 17. Based in San Francisco with 23 employees, Formal will use the funding to hire engineering and sales staff, expand its headquarters, and open its first New York office.

Formal reports securing billions of requests daily for customers including Cursor, Notion, Decagon, Lovable, Granola, Asana, and Mercury. Unite.AI and The Next Web report that Cursor uses Formal across more than ten technologies to govern cloud coding agents reaching model weights, training data, and internal infrastructure, handling roughly 600,000 sessions per week. The Next Web notes similar investor momentum across agent-control startups, pointing to Mint Security's $35 million round the previous week, Bay's $50 million raise in November, and Onyx Security's $113 million round in July.

## Why it matters

The principle of least privilege—giving an identity access only to what it needs for a job—dates back to at least 1975, as Bacha noted to TechCrunch. Most companies still hand out broad database and Software-as-a-Service (SaaS) permissions because fine-grained rules inside individual apps slow down daily work. A customer support rep should ideally view only records tied to assigned tickets, yet admins cannot know in advance which tickets will arrive, so broad access became the default.

AI agents break that compromise. As Bacha told TechCrunch, "Now, with AI, it's a big problem because agents are inheriting those permissions, and they can perform thousands of actions at a speed." A human moves at keyboard speed; an agent wired into databases, cloud APIs, and MCP servers can read or transfer thousands of rows in seconds, and an attacker holding stolen credentials gets the same blast radius.

Cursor's deployment shows the practical upside. As Bacha told The Next Web, "AI agents need access to sensitive systems to do real work, but giving them broad permissions creates enormous security risks." Enforcing tight boundaries outside the agent lets security teams open previously off-limits systems to coding and operational agents.

## How a network access proxy for AI agents works

Rather than relying on each model or agent framework to enforce its own guardrails, Formal places a programmable proxy in the traffic path. Unite.AI reports the platform has three parts:

1. **Endpoint:** a forward proxy on laptops, virtual machines, and Kubernetes clusters that monitors outbound connections and terminates Transport Layer Security (TLS) to inspect traffic.
2. **Connector:** a reverse proxy inside a customer's Virtual Private Cloud (VPC) in front of databases, Kubernetes, Secure Shell (SSH) hosts, and application programming interfaces (APIs). It allows or blocks queries inline, masks sensitive data, and records sessions.
3. **Control Plane:** a central policy layer applied across models, agent frameworks, and deployment environments.

Two mechanisms do the heavy lifting. First, **credential injection**: on supported connections, the proxy supplies passwords, API keys, and secrets itself, so agents never hold raw credentials. Second, **request-level scoping**: rules restrict access down to specific operations, records, fields, MCP servers, and agent skills, even when the underlying application grants broader rights. Bacha described the aim to Unite.AI as controlling "every request an identity makes, down to the specific actions it can take and the data it can access." He also told TechCrunch that Formal's own AI agents inspect traffic and automatically generate policies when gaps appear.

## My take

Moving policy enforcement into the network path is the right architecture for production agents. While building MCP, OpenAPI, and tool-calling infrastructure for our omnichannel agent platform at Assistable AI, the hardest security problems were never prompt instructions. They were raw API keys sitting in runtime environments, broad database roles shared across tools, and deciding which write calls an agent could trigger without human approval.

Proxy-level credential injection removes a major leak path. If prompt injection or a bad loop derails an agent, it cannot leak a password or API key it never held. Keeping policies outside the agent framework also holds up better as teams swap models and MCP clients.

Still, I am skeptical of two claims until they prove out under sustained traffic. First, terminating TLS on developer machines and inspecting database queries inline sits on the critical path. Any latency spike or misparsed query slows down every agent loop, and developers route around brittle security tools fast.

Second, field masking and auto-generated policies carry subtle risks. In my research on [audit logs after redaction](/research/audit-logs-after-redaction), hiding values creates a hard trade-off between debugging an incident and leaking sensitive data through logs. My work on [how minimal data releases can leak a hidden attribute](/research/minimal-findings-hidden-attribute) highlights another limit: masking individual fields does not automatically stop a fast agent from inferring restricted facts across repeated queries.

Finally, keep the traction numbers in context. Billions of daily requests and 600,000 weekly Cursor sessions are company-reported figures, and Mint Security, Bay, and Onyx Security are chasing the same budgets. Latency overhead, protocol depth, and policy debugging will decide who keeps customers after initial pilots.

## What to do about it

**For engineering and platform teams building with MCP:**

- Audit where MCP servers and agent runtimes get secrets. Move long-lived database passwords and admin API keys out of environment variables and behind a broker or proxy that injects scoped credentials.
- Separate read-only and mutating MCP tools cleanly, and scope database roles to specific schemas or views instead of relying on an external proxy alone.
- Test blocked-call failure modes so an agent surfaces a clear error instead of spinning in retries when a proxy denies a mid-workflow query.

If you are building production MCP servers and want scoped credentials, clean tool contracts, and predictable failure handling designed in from the start, that is the work I do in [MCP server development](/hire/mcp-server-development).

**For security teams evaluating agent access proxies:**

- Test protocol coverage against your real stack—custom internal APIs, database drivers, and MCP transports—before buying.
- Check how automated policy updates are versioned and rolled back so an auto-generated rule cannot silently break production jobs.

**For founders and Chief Technology Officers (CTOs):**

- Treat narrow agent access controls as a way to ship higher-value internal workflows safely, rather than a compliance checkbox.

## What to watch next

- **Measured latency overhead.** Whether Formal or competitors publish real latency benchmarks for inline database inspection, TLS termination, and MCP mediation under concurrent load.
- **Native MCP authorization.** How much scoping lands in the MCP specification and server implementations themselves versus dedicated network proxies.
- **Market consolidation.** With Formal ($35 million), Mint Security ($35 million), Bay ($50 million), and Onyx Security ($113 million) all raising in 2026, watch for acquisitions by cloud and networking incumbents over the next 12 to 18 months.
- **Trust in auto-generated policies.** Whether enterprises enable self-generated rules in enforcement mode, or keep them behind human review.
