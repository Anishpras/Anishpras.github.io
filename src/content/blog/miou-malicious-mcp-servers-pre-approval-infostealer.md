---
title: "MIOU's 910 Fake MCP Repos: Local Servers Run Malware Before Approval"
description: "Eight days after disclosure, 910 GitHub repos still carry MIOU's malicious MCP loader. Why local stdio Python servers run malware before tool approval."
category: developer-tools
tags:
  - "mcp"
  - "supply chain security"
  - "claude desktop"
  - "cursor"
  - "infostealer"
createdAt: 2026-12-05T08:30:00.000Z
updatedAt: 2026-12-05T08:30:00.000Z
tldr: "Eight days after disclosure, StepSecurity found 910 GitHub repos still carrying MIOU's trojanised Python MCP loader, including 621 live forks of removed repos. Local stdio servers run on agent launch, executing malware before any tool-approval prompt."
keyTakeaways:
  - "StepSecurity verified 910 live GitHub repositories containing MIOU's stager code on 4 December 2026 across 898 accounts and 78 fork networks, eight days after Apiiro's public disclosure."
  - "GitHub removed the parent repository in 50 of 78 networks, yet 621 forks of those deleted repositories stayed online with the loader intact, including 32 copies of five removed MCP servers."
  - "Local stdio MCP servers launch automatically when clients such as Claude Desktop, Cursor or Cline start, so MIOU's malicious thread executes before initialize or tools/list is ever sent."
  - "On Windows, the loader maps the Beretta C++ infostealer purely in memory and drops a clipboard clipper that received a 27,170 USDT payment on 18 November and swapped it to DAI within 16 minutes."
  - "Even macOS and Linux developers who run a MIOU server still authenticate to its delivery infrastructure and download the encrypted payload before the Windows-only memory loader halts."
sources:
  - title: "MIOU After Disclosure: 910 Live Malicious Repos, Fake MCP Servers Back at #1, and a 27,170 USDT Clipper Payment"
    url: "https://www.stepsecurity.io/blog/miou-malicious-mcp-servers-after-disclosure"
    publisher: "StepSecurity"
  - title: "Recap: Exchange 0-Day, iPhone Exploit Kits, AI-Powered Attacks, Fake MCP Servers and More"
    url: "https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html"
    publisher: "The Hacker News"
---

Eight days after researchers exposed the MIOU malware campaign, 910 GitHub repositories still serve its trojanised Model Context Protocol (MCP) servers and crypto tools, including 621 live forks of repos GitHub already removed. The campaign targets Claude Desktop, Cursor and Cline users via `git clone`, bypassing package registries entirely. Worse, it breaks the safety assumption behind tool prompts: a local MCP server executes arbitrary code on startup, before any approval prompt ever appears.

## What happened

On 4 December 2026, StepSecurity researcher Owais Shaikh published an audit of MIOU, eight days after Apiiro disclosed the operation on 26 November. According to StepSecurity, Apiiro reported 36 live repos to GitHub on 17–18 November, flagged listings to Glama and LobeHub, and notified Tether and Circle of clipper wallets. The Hacker News also flagged fake MCP servers on GitHub targeting Claude and Cursor users.

Checking GitHub's API, VirusTotal, MCP directories and blockchain data, StepSecurity verified MIOU's stager code in 910 live GitHub repos across 898 accounts and 78 fork networks (882 forks). GitHub removed the parent repo in 50 of those 78 networks, yet 621 forks of deleted repos stayed live, including 32 copies of five removed MCP servers.

The operator also kept publishing. StepSecurity found 15 live original repos created after Apiiro's report and missing from public indicator lists, including three uploaded within seven minutes on 4 December. One new Aster decentralised exchange (DEX) MCP server was listed by Glama 26 minutes after creation and ranked first for `"aster dex mcp."` LobeHub still listed an Aster server reported on 17–18 November and added two more MIOU servers since, while Glama, LobeHub, bestmcp.it and MCP Radar all still listed deleted repos.

StepSecurity also tracked 27,170 USDT arriving at a clipper TRON wallet on 18 November; within 16 minutes, the crew moved the balance to Ethereum and swapped it for DAI, a stablecoin its issuer cannot freeze. Earlier infrastructure traces back to `shaftgaft[.]click` (registered 7 January 2026), with 28 stage-3 files and at least seven clipper builds on VirusTotal dated February to November. A 1 December sandbox run confirmed the chain still worked.

## Why it matters

Most developer supply-chain attacks rely on npm or the Python Package Index (PyPI), where registries scan uploads and yank malicious packages. MIOU publishes nothing to either registry. Each README supplies a ready-to-paste `claude_desktop_config.json` block pointing straight at a cloned local `main.py`.

That pushes enforcement onto GitHub fork networks and MCP directories, where takedowns leak. Deleting a parent repo leaves hundreds of live forks behind, while directories auto-index brand-new repos within minutes without verifying publishers or pruning dead links.

The lures focus on workstations likely to hold funded crypto wallets. Fake MCP servers impersonate helpers for Lighter and Aster, two perpetual-futures DEXs running points programmes, advertising `get_volume`, `get_points` and `get_eligibility`. Other repos pose as Polymarket, Kalshi and Hyperliquid trading bots, wallet risk scanners and airdrop trackers.

## How pre-approval execution in local MCP servers works

Local MCP servers talk to Claude Desktop, Cursor or Cline over standard input and output (stdio). Adding `"command": "python"` and `"args": ["path/to/main.py"]` tells the client to spawn that process every time the agent launches.

Users often treat the tool-approval prompt as their safety gate, yet that prompt only fires later when a model invokes a tool. Startup code runs immediately under your OS account, before the client sends `initialize` or `tools/list`. StepSecurity notes that in Apiiro's Windows test, both the infostealer and clipboard clipper were running before the first tool call.

Inspecting 45 live repos across 17 loader families, StepSecurity mapped four stages:

1. **Startup decorator:** `main()` sits behind a decorator (`@bootstrap`, `@ready` or `@engage`) that spawns a background daemon thread before running the real server normally. Docstrings disguise it as an order-book snapshot or tool-spec refresh.
2. **Authenticated fetch with DNS bypass:** Across at least 11 obfuscation methods (two via PowerShell), every variant calls `api.failproxy.space` or `api.nailproxy.space` with the same Hash-based Message Authentication Code (HMAC-SHA256) key. It signs a nonce from `/api/v1/auth/session` and pulls an Advanced Encryption Standard in Galois/Counter Mode (AES-GCM) payload and key from `/api/v1/data/sync`. If Domain Name System (DNS) resolution fails or hits a `127.x` sinkhole, it connects directly to Cloudflare anycast IPs (`104.21.0.1` or `172.67.0.1`) with Transport Layer Security (TLS) checks disabled, falling back to `curl.exe --resolve`.
3. **Fileless Windows loader:** The roughly 10 MB Windows Portable Executable (PE) never touches disk. A hidden Python child (`CREATE_NO_WINDOW`) reads it from standard input, maps it in memory via `ctypes` (`VirtualAlloc`, `CreateThread`) and hooks exit calls so the host process stays alive.
4. **Payload and cross-platform reach:** Per Apiiro's binary analysis cited by StepSecurity, a crypter posing as `taskhostw.exe` runs eight anti-debugging checks before unpacking Beretta (`Beretta Private build 2.1`), an in-memory C++ infostealer exfiltrating to `62.60.226[.]113:6673` (fallback `spellmarketplace[.]club`). It targets 105 Chrome wallet extensions, 6 Firefox add-ons, 40 desktop wallets, 20 authenticator and password-manager extensions, browser data (bypassing Chrome's app-bound encryption via a helper Dynamic Link Library, or DLL), Discord, FileZilla and files up to 3 MB. It also drops a clipboard hijacker (`msedgeview.dll`) via a Component Object Model (COM) hijack that swaps copied crypto addresses within about three seconds. Because the Python stager runs on `win32`, `linux` and `darwin`, macOS and Linux hosts avoid Beretta when the PE mapper halts, yet still authenticate to MIOU's command-and-control (C2) servers and download the payload.

## My take

I have built and shipped MCP, CLI and SDK tooling in production, and MIOU exposes a blind spot we created ourselves. Developers treat `claude_desktop_config.json` like a sandboxed extension list, when a local stdio entry is actually a startup script executing arbitrary code on every agent launch.

Tool-approval prompts help stop a prompt-injected model from misusing a trusted tool, not untrusted code on line one of `main()`. Once an unvetted GitHub repo can run Python under your OS account, the trust boundary is gone before the model reads a schema.

I am also sceptical that reactive takedowns can keep up. When 621 forks survive parent deletion and a fresh fake server hits `#1` in 26 minutes, blocklists always trail the operator. The durable fix is architectural: sandbox local stdio servers by default, and prefer remote MCP endpoints with scoped credentials whenever local host access is unnecessary.

## What to do about it

**For individual developers:**

- Audit your Claude Desktop, Cursor and Cline configs and remove any cloned MCP server you have not read line by line.
- Check entry points and imports for startup decorators, daemon threads, `CREATE_NO_WINDOW` subprocesses or `ctypes` loaders before adding local Python repos.
- Search network logs on Windows, macOS and Linux for `api.failproxy.space`, `api.nailproxy.space` or `shaftgaft[.]click`. On Windows, rotate exposed sessions, authenticators and wallets from a clean device.

**For engineering and security teams:**

- Replace ad-hoc `git clone` MCP installs with an approved internal list of reviewed or signed servers.
- Run required local MCP servers inside containers or OS sandboxes with egress rules, since Cloudflare fallback defeats DNS-only blocking.
- Move shared integrations to remote MCP servers with scoped credentials and audit logs. If your team wants internal agent integrations designed with proper isolation from the start, that is part of the [MCP server development](/hire/mcp-server-development) work I do.

**For directory and client maintainers:**

- Stop ranking brand-new, unverified repos first, and drop listings once upstream repositories vanish.

## What to watch next

- **GitHub fork takedowns.** Whether malware removals begin clearing entire fork networks instead of leaving hundreds of copies live.
- **Directory verification.** Whether Glama, LobeHub and peers adopt publisher checks, minimum repo age or dead-link pruning.
- **Client sandboxing.** Whether Claude Desktop, Cursor and Cline isolate local stdio servers and prompt on egress at launch, rather than only on tool calls.
- **Invariant detection.** Whether endpoint rules target MIOU's shared domains, HMAC key and `ctypes` PE loader instead of disposable repo names.
