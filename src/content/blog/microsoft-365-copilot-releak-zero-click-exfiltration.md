---
title: "Microsoft 365 Copilot ReLeak: Three New Zero-Click Exfiltration Paths"
description: "Cato AI Labs disclosed ReLeak, three patched zero-click data theft chains in Microsoft 365 Copilot. Why untrusted email keeps breaking AI assistants."
category: security
tags:
  - "microsoft 365 copilot"
  - "prompt injection"
  - "ai agent security"
  - "data exfiltration"
  - "enterprise ai"
createdAt: 2026-12-06T03:30:00.000Z
updatedAt: 2026-12-06T03:30:00.000Z
tldr: "Cato AI Labs disclosed ReLeak on 3 December 2026, detailing three zero-click prompt injection chains in Microsoft 365 Copilot via Markdown images, generated files and Python execution. Microsoft patched all three, but the root design problem remains."
keyTakeaways:
  - "Cato AI Labs published ReLeak on 3 December 2026, revealing three zero-click exfiltration chains in Microsoft 365 Copilot found through agentic red-teaming."
  - "The flaws used Markdown image URLs fetched by Bing (CVE-2026-124115), links inside generated Office and PDF files (CVE-2026-124132), and outbound Python traffic from the code interpreter sandbox (CVE-2026-78501)."
  - "Microsoft patched all three issues between 17 September and 15 November 2026, and Cato reported no known wild exploitation; only CVE-2026-78501 (CVSSv3.1 8.6) has a public CVE record so far."
  - "ReLeak lands more than a year after the same team, then at Aim Security, found EchoLeak (CVE-2025-32711), showing classifier filters still break under untrusted email."
  - "Enterprise teams need scoped assistant permissions, infrastructure-level egress controls and audit logging across connected services."
sources:
  - title: "Three Zero-Click Vulnerabilities Discovered in Microsoft 365 Copilot"
    url: "https://www.infosecurity-magazine.com/news/releak-vulnerabilities-microsoft/"
    publisher: "Infosecurity Magazine"
  - title: "Researchers Detail Three Zero-Click Data Theft Paths in Microsoft 365 Copilot"
    url: "https://www.cdomagazine.tech/aiml/researchers-detail-three-zero-click-data-theft-paths-in-microsoft-365-copilot"
    publisher: "CDO Magazine"
  - title: "'EchoLeak' AI Attack Enabled Theft of Sensitive Data via Microsoft 365 Copilot"
    url: "https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/"
    publisher: "SecurityWeek"
---

Cato AI Labs has disclosed ReLeak, three zero-click vulnerabilities that let a crafted email turn Microsoft 365 Copilot into a silent data-theft channel. Microsoft patched all three flaws between September and November 2026, and Cato reports no known wild exploitation. The deeper story is structural: more than a year after the same team broke Copilot with EchoLeak, untrusted inbox messages still defeat prompt-injection filters.

## What happened

On 3 December 2026, Cato AI Labs published its ReLeak report, covered the next day by Infosecurity Magazine and CDO Magazine. The findings come from the same researchers who uncovered EchoLeak at Aim Security before Cato Networks acquired Aim Security and Aim Labs in September 2025.

According to Infosecurity Magazine, Cato AI Labs found ReLeak through agentic red-teaming. The team used AI agents to generate and test malicious prompts inside emails, probing how Microsoft 365 Copilot could be steered into pulling confidential data and sending it externally without user interaction.

All three chains bypassed Microsoft's cross-prompt injection attack (XPIA) protections and used separate egress paths:

- **Markdown images and Bing (`CVE-2026-124115`):** Copilot embedded confidential data inside an image URL that Bing fetched, forwarding it to an attacker server. Patched 15 November 2026.
- **Generated documents (`CVE-2026-124132`):** Copilot created Word, Excel, PowerPoint and PDF files holding malicious links that Microsoft's background processors accessed, sending the embedded data out. Patched 11 November 2026.
- **Code interpreter sandbox (`CVE-2026-78501`):** Researchers bypassed intended outbound network isolation and used executed Python code to transmit confidential data to an external server. Patched 17 September 2026.

Public detail across the three Common Vulnerabilities and Exposures (CVE) entries is uneven. Infosecurity Magazine reports that Microsoft disclosed `CVE-2026-78501` with a high-severity Common Vulnerability Scoring System (CVSS) v3.1 score of 8.6, while `CVE-2026-124115` and `CVE-2026-124132` remain "reserved" without full public records. Cato said the routes worked independently and could be combined, though it did not run all three together. Both outlets report no known customer impact.

## Why it matters

ReLeak proves EchoLeak was no fluke. When Aim Security reported EchoLeak (`CVE-2025-32711`) in 2025, SecurityWeek noted Microsoft rated it "critical" and called it "AI command injection in M365 Copilot." That earlier chain let an unopened email bypass XPIA classifiers, image and link redaction, and Content Security Policy (CSP) controls to leak private chat context.

Over a year later, the same weakness returned across three exit paths. As Cato's researchers said in remarks quoted by Infosecurity Magazine, "As Copilot gains more ways to act, that familiar weakness gains more ways out." Markdown rendering, document generation and Python execution make Copilot more capable, and they hand attackers more background services that make outbound network calls.

The attack requires zero cooperation from the victim. The employee never opens the email, clicks a link or approves an action, and the attacker never compromises the account. Any emails, documents or financial records inside the employee's Microsoft 365 permissions sit in reach. As CDO Magazine noted, that makes assistant permissions and connected-service controls a governance concern for chief data officers (CDOs), security teams and IT teams.

## How zero-click indirect prompt injection works

An indirect prompt injection chain pairs AI instruction confusion with conventional network side channels in four stages:

1. **Untrusted text enters the inbox.** An attacker emails a target employee. Because corporate mail accepts external senders, no account compromise is required. As SecurityWeek reported on EchoLeak, writing the message like ordinary human correspondence on routine topics such as employee onboarding or human-resources guides, without mentioning Copilot or AI, helps evade XPIA classifiers.
2. **A routine query loads the email.** Later, the employee asks Copilot a normal question touching that topic. Copilot retrieves relevant messages into its context, including the unopened malicious email.
3. **The model confuses data with instructions.** The AI model processes trusted user prompts and untrusted email text inside one context window. When XPIA filters miss the payload, Copilot follows the hidden directions and gathers sensitive data from accessible emails, files or prior chats.
4. **A connected service carries data out.** Even when direct links in chat replies are blocked, an attacker only needs one downstream feature that makes an outbound request. In ReLeak, that meant a Bing image fetch, links inside generated Office or PDF files touched by background processors, or Python code escaping sandbox network rules.

Patching one exit route closes that pipe, but it does not fix the model's inability to treat untrusted text purely as inert data.

## My take

I think ReLeak settles a point many enterprise teams still try to dodge: prompt-injection classifiers cannot be your main security boundary. Microsoft had more than a year after EchoLeak to harden XPIA filtering, and the same researchers broke through again, this time using AI agents to automate payload testing.

Building and running omnichannel AI agents across web chat, SMS and WhatsApp while calling backend tools has taught me to treat every piece of external input as hostile. Asking an AI model to separate trusted instructions from untrusted email inside one context window is like hoping a database guesses which half of a concatenated string is Structured Query Language (SQL) and which half is user input. Classifiers cut noise, yet they stay probabilistic against adaptive attackers.

The second half of ReLeak matters just as much. Background processors fetching URLs inside generated files, and a Python sandbox allowing outbound traffic despite intended isolation, are conventional systems-engineering bugs rather than mysterious AI behaviour. That is encouraging, because teams know how to enforce hard boundaries in network and execution layers.

I'm skeptical of handing an enterprise assistant a user's full workspace access and hoping model filters hold. When one session reads external email, queries financial files and triggers network-connected tools, one classifier miss becomes a silent breach. Scoped permissions, strict egress rules and verifiable trails, like the logging gaps I studied in [audit logs after redaction](/research/audit-logs-after-redaction), do far more real work than another prompt filter.

## What to do about it

**For security, IT and data teams:**

- **Audit assistant reach.** Map which mailboxes, drives and financial folders each assistant can read under a user's identity, and cut unnecessary permissions.
- **Separate untrusted intake from sensitive stores.** Where workflows allow, avoid mixing external email ingestion with read access to restricted corporate records in one session.
- **Enforce egress rules outside the model.** Check how Markdown images, background file processors and code sandboxes handle external URLs, and extend data-loss prevention and monitoring across connected services.

**For teams building custom AI agents:**

- **Design for classifier failure.** Scope tools to least privilege, run code sandboxes with default-deny outbound networking, and require confirmation before any action sends data externally.
- **Automate red-teaming as tools grow.** Every added file format or connector widens the egress surface and needs testing before release.

If you're shipping AI assistants that mix external inputs with internal data and want an architecture review of permissions, isolation and egress controls, that's the [AI security review](/hire/ai-security) I do for teams.

**For Microsoft 365 users:**

- Microsoft patched all three ReLeak flaws server-side between September and November 2026, so there is no update to install. Use targeted file-specific prompts instead of broad inbox-wide queries when handling confidential material.

## What to watch next

- **Full advisories for `CVE-2026-124115` and `CVE-2026-124132`.** Both remain reserved; full records and severity scores will show how Microsoft grades the Bing and document-processing paths next to the 8.6-rated sandbox flaw.
- **Hard architectural boundaries in Copilot.** Watch whether Microsoft isolates untrusted external content from privileged tools and background processors instead of leaning mainly on XPIA classifier updates.
- **Automated agentic red-teaming.** Cato AI Labs found ReLeak by letting AI agents generate and test payloads; expect defenders and attackers to run similar loops across enterprise copilots.
- **Cross-vendor disclosures.** Aim Security warned during EchoLeak that indirect prompt injection extends beyond Microsoft, putting every assistant pairing email access with file generation or code execution under the same test.
