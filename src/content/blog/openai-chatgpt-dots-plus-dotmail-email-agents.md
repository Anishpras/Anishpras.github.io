---
title: "OpenAI Brings Dots to Plus and Gives Agents Dotmail Addresses"
description: "OpenAI opens ChatGPT Dots to Plus globally and rolls out dotmail.com addresses. How the scoped inbox model works and where auto-sent replies create risk."
category: ai
tags:
  - "openai"
  - "chatgpt dots"
  - "dotmail"
  - "ai agents"
  - "email agents"
createdAt: 2026-12-05T06:00:00.000Z
updatedAt: 2026-12-05T06:00:00.000Z
tldr: "OpenAI opened ChatGPT Dots to Plus worldwide on 2 December and began rolling out dedicated dotmail.com addresses. Forwarding threads avoids full Gmail or Outlook sync, though auto-sent CC replies and lingering memory state still carry risk."
keyTakeaways:
  - "On 2 December 2026, OpenAI opened ChatGPT Dots to Plus subscribers worldwide and expanded coverage to the EEA, UK, and Switzerland, alongside Business and Enterprise plans."
  - "Dedicated @dotmail.com addresses are rolling out to Pro and Business first, then Plus, with an off-by-default admin preview on ChatGPT Enterprise."
  - "Forwarding or CCing a dot avoids syncing a full Gmail or Outlook inbox, and the dot ignores thread replies from anyone other than the owning account."
  - "Auto-review lets a dot reply to everyone in To and Cc without showing a draft first, and mailbox deletion does not clear data already stored in chat or tasks."
  - "Running cloud-hosted background agents for Plus subscribers raises hard unit-economics and throttling questions across more than 100 million paying subscribers."
sources:
  - title: "Bringing dots to more people in ChatGPT"
    url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
    publisher: "OpenAI"
  - title: "Set up and use your dot's email"
    url: "https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email"
    publisher: "OpenAI Help Center"
  - title: "OpenAI rolls out Dots agent to ChatGPT Plus"
    url: "https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/"
    publisher: "TechCrunch"
---

OpenAI opened its proactive ChatGPT Dots agent to Plus subscribers worldwide on 2 December 2026 and began rolling out dedicated `@dotmail.com` email addresses so users can delegate tasks without syncing their whole inbox. Giving an agent its own scoped address removes a major adoption blocker for everyday assistants, though auto-sent group replies and lingering memory state still leave sharp operational risks.

## What happened

OpenAI announced on 2 December 2026 that ChatGPT Dots, introduced in September to compete with assistants such as Instinct, Meta's Muse, and Fo, is now available globally on Plus, Pro, Business Standard, and Business Premium plans, and enabled by default on ChatGPT Enterprise. Availability also expands to the European Economic Area (EEA), the UK, and Switzerland. TechCrunch reports OpenAI said ChatGPT now has 1.2 billion weekly active users and more than 100 million paying subscribers.

Each dot runs on its own cloud virtual computer, draws context from prior ChatGPT and Codex chats, and works across more than 10,000 plugins including Slack, Gmail, Google Drive, OpenTable, Instacart, DoorDash, Figma, HubSpot, and Atlassian. The update adds an activity view to inspect or stop background jobs across ChatGPT, Slack, and text, plus a revised mobile app with a Dots tab and pinnable navigation items.

OpenAI also expanded login and checkout support. With user approval, a dot can fill credentials from 1Password or ChatGPT's Password Manager. For U.S. Plus and Pro users, ChatGPT Wallet, built with American Express, Chase, Mastercard, and Visa, lets a dot check out after user review while hiding card details from both the agent and the merchant.

The biggest architectural addition is Dotmail, detailed in OpenAI's Help Center. Email addresses roll out to Pro and Business first, then Plus. On Enterprise, Dotmail starts off during an admin preview with no confirmed end date, after which OpenAI plans to enable it by default unless an admin opts out. Texting via iMessage or Rich Communication Services (RCS) remains limited to eligible Pro users in the U.S., Canada, and Mexico, while live meeting help is still in development.

## Why it matters

Until now, giving an AI assistant email work typically meant connecting an entire Gmail, Microsoft, or iCloud account. For most engineering teams and privacy-conscious users, handing a background agent standing read access to years of correspondence, billing alerts, and password resets is too wide a permission boundary.

Dotmail replaces that all-or-nothing sync with explicit per-message intake. Forwarding a hotel confirmation, vendor quote, or project update exposes only that thread. OpenAI's help documentation states plainly: "Giving it an email address doesn't give it access to the rest of your inbox."

Scale amplifies that design choice. Moving persistent agents from Pro into ChatGPT Plus brings background monitoring for price drops, recurring bills, apartment listings, and sales follow-ups to a base above 100 million paying subscribers. Email becomes a mainstream agent channel rather than a niche developer setup.

## How Dotmail email delegation works

Dotmail governs an agent's email access through four rules that differ from a standard mailbox.

1. **Permanent handles:** Personal accounts pick a 1 to 30 character `@dotmail.com` handle (such as `alex@dotmail.com`), Business workspaces use a subdomain (`alex@acme.dotmail.com`), and Enterprise assigns an address from work email. Each dot gets one unchangeable address; turning email off pauses delivery while keeping it reserved. Team, archived, and local-only dots are excluded.
2. **Owner-only triggers:** Only the owning ChatGPT account's email address can assign tasks. If an external contact replies on a copied thread, the dot ignores their message and any recipients they add. The owner must forward third-party replies directly to the dot with fresh instructions.
3. **Outbound replies and Auto-review:** A dot can email its owner first with task updates, but cannot cold-email anyone else. When the owner includes other people in `To` or `Cc`, including outside the workspace, the dot can reply to everyone on that list. Auto-review checks the draft and confirms recipients match `To` and `Cc`; if both pass, it sends without waiting for approval.
4. **Disclosure and retention:** Outgoing mail includes an uneditable line stating the sender is a ChatGPT assistant. That line stays on in the European Union (EU), while users outside the EU can toggle off the signature setting where available. OpenAI treats Dotmail exchanges like ChatGPT chats: memory can retain details about third parties in forwarded threads, and personal accounts outside the EEA and UK may feed model training if the improvement toggle is on. Business and Enterprise workspaces are excluded from training by default. Deleting a message removes it from the dot's mailbox, but anything already shared in chat or tasks stays behind.

## My take

From building an omnichannel AI agent platform across voice, SMS, WhatsApp, and web chat, I think giving each agent its own scoped email address is the right move. In production, the main adoption blocker is rarely whether a model can write a good reply. It is convincing a user or IT lead to grant full inbox credentials to software that still makes mistakes. Ignoring replies from anyone other than the account owner is also a sensible barrier against thread hijacking on external chains.

Three operational choices still make me skeptical.

First, letting Auto-review send replies to external `To` and `Cc` recipients without mandatory draft sign-off is too aggressive as a default. OpenAI's own help page warns: "Your dot can misunderstand a request or send a reply sooner than you expect." Drafting is reversible; emailing a customer is not. I'd bet disciplined users stop CCing their dot on live external threads and instead forward messages privately with explicit draft-only instructions.

Second, the unit economics of dedicated cloud virtual computers inside Plus pricing deserve a hard look. Keeping background monitors, browser sessions, and plugin calls running across more than 100 million paying subscribers costs real compute. Either OpenAI is subsidizing margin to fend off Meta's Muse, Instinct, and Fo, or tight sending caps and quiet throttling will limit how proactive Plus dots really are.

Third, mailbox deletion that leaves chat history, tasks, and memory intact creates a governance gap. That split between what looks deleted and what persists in agent state mirrors the retention issues I study in my research on [audit logs after redaction](/research/audit-logs-after-redaction). Scoped intake only protects privacy if downstream deletion is scoped the same way.

## What to do about it

**For builders shipping AI agents:** Copy the scoped-address pattern instead of requesting full inbox permissions during onboarding. Authenticate task triggers against the owning account, require explicit sign-off before external sends, and propagate deletion across mailboxes, task logs, and memory together. If you are building production agents across voice, chat, or email and want help getting permissions, failure handling, and cost per task right, that is the [voice and AI agent development](/hire/voice-ai-agents) work I do for teams.

**For engineering and IT teams:** On Enterprise, set a Dotmail policy during the admin preview before OpenAI turns it on by default. Check whether staff forwarding client threads into personal Plus accounts could retain third-party data in memory or expose it to model training outside the EEA and UK.

**For Plus and Pro users:** Forward sensitive threads to your dot alone and ask for a draft rather than CCing it with external contacts. Pick your `@dotmail.com` handle carefully since it is permanent, and check memory and model-improvement toggles before forwarding client mail.

## What to watch next

- **Plus Dotmail rollout and limits.** How quickly email reaches Plus after Pro and Business, and how strict per-dot sending caps and background compute limits feel under real load.
- **Enterprise preview end date.** OpenAI has not set a closing date for the admin preview, after which Dotmail defaults to on for eligible workspaces.
- **Live meeting assistance.** Moving from async email and post-call summaries to live in-meeting intervention will test latency and interruption handling much harder.
- **Wallet and login reliability.** Whether 1Password fills and ChatGPT Wallet checkouts hold up across merchant sites without plugins will show if cloud-computer execution is reliable enough for routine purchases.
