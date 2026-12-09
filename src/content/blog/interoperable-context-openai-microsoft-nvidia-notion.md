---
title: "OpenAI, Microsoft, Nvidia and Notion Push Portable Context, Keep Memory"
description: "OpenAI, Microsoft, Nvidia and Notion launched the Interoperable Context letter to make agent skills and plugins portable, without Google or Anthropic."
category: developer-tools
tags:
  - "interoperable context"
  - "mcp"
  - "ai agents"
  - "developer tools"
  - "standards"
createdAt: 2026-12-07T06:00:00.000Z
updatedAt: 2026-12-07T06:00:00.000Z
tldr: "OpenAI, Microsoft, Nvidia and Notion published the Interoperable Context letter on 7 December to make agent skills, plugins and instructions portable. Google and Anthropic are absent from the founding roster, and the letter carves out agent memory."
keyTakeaways:
  - "OpenAI, Microsoft, Nvidia and Notion published the Interoperable Context open letter on 7 December 2026, pledging to adopt and extend shared standards for portable agent context."
  - "The letter builds on MCP, AGENTS.md, Agent Skills and Agent Plugins, yet Anthropic (which created MCP and originally developed Agent Skills) and Google are not on the founding roster."
  - "Conversation histories, memories, personalization and other internal states are explicitly excluded from portability, keeping the stickiest layer inside each vendor's platform."
  - "The initiative currently names no governing body, technical specification or timeline, and invites other companies to join its working group by email."
  - "Engineering teams should keep instructions, skills and MCP tool servers in repositories they own, and treat vendor-managed agent memory as a cache rather than a system of record."
sources:
  - title: "Interoperable Context"
    url: "https://interoperable-context.org/letter"
    publisher: "Interoperable Context"
  - title: "OpenAI, Microsoft, Nvidia push standards to let enterprises switch AI agents more easily"
    url: "https://www.cio.com/article/4257901/openai-microsoft-nvidia-push-standards-to-let-enterprises-switch-ai-agents-more-easily.html"
    publisher: "CIO"
  - title: "Microsoft and OpenAI's AI Agent Club Leaves Out Anthropic, Google"
    url: "https://uctoday.com/microsoft-openai-ai-agent-club-leaves-out-anthropic-google"
    publisher: "UC Today"
---

OpenAI, Microsoft, Nvidia and Notion published the Interoperable Context open letter on 7 December 2026, calling for shared formats so teams can reuse agent skills, plugins, instructions and knowledge bases across platforms. As base AI models grow easier to swap, context has become the main switching cost. Yet the founding roster omits Anthropic, Google, Salesforce, Zoom, Cisco and Amazon Web Services (AWS), and the pledge leaves conversation histories and learned memory inside each vendor's platform.

## What happened

On 7 December 2026, OpenAI, Microsoft, Nvidia and Notion launched the Interoperable Context working group with a letter at interoperable-context.org. Notion chief executive Ivan Zhao announced the effort on X, writing, "Customers' context belongs to customers, and it should work across every model and every agent." Microsoft executive Charles Lamanna backed the push on X, arguing customers should own and control the data powering their agents across whichever tools they pick, according to UC Today.

The letter defines context as the habits, preferences, trusted sources and work patterns that make an agent useful. As portable examples, it cites shared knowledge bases, plugins, skills and instructions reused from one source across any agent, and documents or artifacts passed between agents.

The collaborators build on four specifications: the Model Context Protocol (MCP), AGENTS.md, Agent Skills and Agent Plugins. The letter states, "Where standards already exist, we will adopt and extend them." Where gaps remain, they promise to write new standards together and invite partners to email `join@interoperable-context.org`.

Both CIO and UC Today note what is missing: a timeline, a governing body, a technical spec and any priority list. The roster has sharper gaps. UC Today points out that Anthropic—which created MCP and originally developed Agent Skills—is absent, along with Google, whose Agent2Agent protocol goes unmentioned. Salesforce (owner of Slack), Zoom, Cisco and AWS are absent too. By contrast, when the Linux Foundation launched its Agentic AI Foundation in December 2025 to steward MCP and AGENTS.md, AWS, Anthropic, Google, Microsoft and OpenAI all joined as platinum members, alongside Salesforce and Cisco as gold members.

## Why it matters

As base AI models become easier to substitute, the context around them drives switching costs. Neil Shah, vice president of research at Counterpoint Research, told CIO that standardizing context lets chief information officers swap in better agents without re-teaching them how the business operates. Omdia chief analyst Lian Jye Su added in CIO that fragmented enterprise data slows agent rollouts and shared formats could cut custom integration work, while JP Data managing director Anand Joshi noted teams could assign competing agents to different tasks.

The catch sits inside the letter. After defining context around habits, preferences and work patterns, the collaborators carve out conversation histories, memories, personalization and other internal states, saying users and platforms may reasonably keep those private within a host agent alongside proprietary system details.

Shah captured that risk in CIO: "You might be able to port your files to a rival agent, but leaving behind two years of learned behavioral memory will still feel like starting from scratch."

Analysts flagged two further limits in CIO. Joshi warned that model vendors can back an open baseline while tying premium features to proprietary metadata that works only on their own stack. On governance, Gartner vice president analyst Sumit Agarwal noted that a shared format cannot enforce access rules alone: payloads may need embedded source details, identity and access controls, and receiving platforms must authenticate users and verify permissions before acting.

## How portable agent context works

Agent context splits into four layers, and current standards cover only the first three:

1. **Tool and data connections (MCP):** The Model Context Protocol defines a client-server interface for agents to discover tools and query repositories or document stores. Teams maintain one MCP server instead of separate connectors per vendor.
2. **Static instructions and reusable workflows (AGENTS.md, Agent Skills, Agent Plugins):** OpenAI authored AGENTS.md so coding agents read repo rules from plain files, while Anthropic originally developed Agent Skills to package reusable procedures. Because these live as files, compliant runtimes share one source of truth.
3. **Shared knowledge bases and cross-agent artifacts:** Reference stores and outputs passed between agents. Safe portability requires provenance and policy checks—carrying source and permission metadata with each payload, and tracing usage with what Agarwal called context graphs in CIO.
4. **Learned memory and internal state:** Conversation transcripts and inferred preferences stored inside a host agent. The letter leaves this layer unportable.

Cross-vendor plumbing is still shipping one platform at a time. UC Today reports that Google requires agents to access Google Workspace data through its MCP servers starting 1 February 2027, while Okta is adding Cross App Access support for Slackbot, Zoom's ZoomMate and Glean under existing identity policies. That covers connectivity and permissions, not shared memory.

## My take

I think the direction is right, and I am skeptical this letter changes much until three gaps close.

First, launching a working group around MCP and Agent Skills without Anthropic—the author of both—or Google looks more like coalition positioning than an industry standard. The Linux Foundation's Agentic AI Foundation already brought Anthropic, Google, AWS, Microsoft and OpenAI together in December 2025. Spinning up a four-logo letter outside that body invites incompatible vendor extensions.

Second, the memory carve-out is where real lock-in sits. Building an omnichannel AI agent platform across voice, SMS, WhatsApp and web chat on OpenAPI and MCP infrastructure showed me where switching actually hurts. Moving prompts, repository rules and MCP servers is straightforward when they live in your own codebase. Losing accumulated customer state and learned preferences inside a vendor's runtime is what keeps teams stuck. Privacy is a real constraint, not a reason to block portability: encrypted, user-authorized exports protect private data without trapping it.

Third, portable context without portable permissions creates an audit gap. Once derived context moves across vendor runtimes, proving who authorized a read gets harder. I ran into a related failure mode in my research on [what audit logs need after redaction](/research/audit-logs-after-redaction): when data crosses boundaries or gets stripped down, reconstructing why an agent acted fails unless provenance and access checks travel with the payload.

## What to do about it

**For engineering and platform teams:**

- Keep instructions, skills and tool definitions in your own version-controlled repositories using plain formats like AGENTS.md and standard MCP servers, not inside one vendor's web interface.
- Treat your MCP layer as the portability boundary. When business logic and data access sit behind MCP servers you own, swapping the calling agent becomes a configuration change.
- Store durable customer facts, workflow rules and templates in databases you control, and treat built-in agent memory as a disposable cache.
- Attach scoped agent identities, provenance metadata and structured audit logs to every tool call now.

If you are building or cleaning up MCP servers so your tools and context stay portable across agent platforms, that is the [MCP server development](/hire/mcp-server-development) work I do with teams.

**For engineering leaders and IT buyers:**

- Treat the 7 December letter as a statement of intent, not a deliverable. It ships without a spec, governance body or deadline.
- Before renewing an agent contract, ask in writing whether skills, instructions and memories can be exported in a documented format, and who retains behavioral state if you leave.
- Map which vendors run across your stack and track concrete dates, including Google's 1 February 2027 Workspace MCP cutoff.

## What to watch next

- **Who joins next.** Whether Anthropic, Google, AWS, Salesforce, Cisco or Zoom join interoperable-context.org—or back a rival track—will show whether this becomes an industry baseline.
- **Overlap with the Agentic AI Foundation.** Watch whether proposed extensions fold into the Linux Foundation's Agentic AI Foundation or split into competing specs.
- **A first draft spec and governance model.** Execution starts when the group publishes schemas, names a neutral steward and says whether user-controlled memory exports will ever enter scope.
- **1 February 2027: Google Workspace MCP enforcement.** Google's MCP-only Workspace cutoff will test cross-platform identity and permission boundaries under production traffic.
