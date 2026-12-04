---
title: "One Click, Three MCP Servers: Why Registered Isn't Trusted in OAuth"
description: "Salt Labs found one-click account takeovers in MCP OAuth at three big services. The fixes are basic OAuth hygiene that every MCP server builder should check now."
category: developer-tools
tags:
  - "mcp"
  - "oauth"
  - "account takeover"
  - "api security"
  - "ai agents"
createdAt: 2026-12-04T11:00:00.000Z
updatedAt: 2026-12-04T11:00:00.000Z
tldr: "Salt Labs showed that open OAuth client registration on MCP servers, combined with one more mistake (loose redirect checks, a consent step open to cross-site requests, or consent shared across clients), let an attacker take over accounts at three large services with one click. PKCE did not help."
keyTakeaways:
  - "On 1 December 2026, Salt Labs published one-click account takeover paths in the MCP OAuth flows of a cloud collaboration platform, a social network's ads platform and an online payment service, together serving hundreds of millions of users. The companies are not named."
  - "All three let any app register itself as an OAuth client. A second, different flaw at each service turned that self-registered identity into a valid token for the victim's account."
  - "PKCE did not stop it, because the attacker starts the flow and holds the verifier."
  - "Neither Salt nor the coverage reports exploitation in the wild, and fix status was not disclosed."
  - "MCP server builders should turn off open registration where possible, match redirect URIs exactly, tie consent to each client and protect the consent step against cross-site requests."
sources:
  - title: "Registered Is Not Trusted: One-Click Account Takeovers Through MCP OAuth"
    url: "https://salt.security/blog/registered-is-not-trusted-one-click-account-takeovers-through-mcp-oauth"
    publisher: "Salt Security"
  - title: "MCP OAuth Flaws Could Let Hackers Hijack AI-Connected Accounts With One Click"
    url: "https://cybersecuritynews.com/mcp-oauth-flaws/"
    publisher: "Cyber Security News"
  - title: "Salt Labs Details One-Click Account Takeover Paths in MCP OAuth"
    url: "https://www.unite.ai/salt-labs-details-one-click-account-takeover-paths-in-mcp-oauth/"
    publisher: "Unite.AI"
---

Researchers at Salt Labs have shown that three large online services exposed their users to one-click account takeovers through the OAuth login flows behind their MCP servers. The services, a cloud collaboration platform, a social network's ads platform and an online payment service, together serve hundreds of millions of users. The bugs were ordinary OAuth mistakes. MCP made them reachable by letting any app register itself as a client, and every team shipping an MCP server should check for the same three mistakes this week.

## What happened

On 1 December 2026, Salt Labs, the research team at API security company Salt Security, published "Registered Is Not Trusted: One-Click Account Takeovers Through MCP OAuth". MCP, the Model Context Protocol, is the standard that lets AI assistants such as Claude or ChatGPT connect to outside tools and data. Remote MCP servers usually use OAuth so a user can grant an assistant access to their account.

Salt says it reported each issue through coordinated disclosure and removed identifying details at the companies' request. Cyber Security News, covering the research on 2 December, notes that the disclosure reported no malware or confirmed exploitation in the wild. Neither source says when or whether each fix shipped.

According to Salt, the potential impact differed by service:

- **Cloud collaboration platform:** access to confidential files, creating external share links and uploading to the victim's projects, depending on permissions.
- **Social network ads platform:** reading advertiser account data, and depending on permissions, changing ads and potentially affecting campaign budgets. Salt confirmed a tool call that returned advertiser account information.
- **Payment service:** financial and transaction data and supported merchant operations. Cyber Security News notes the report did not document unauthorised payments.

## Why it matters

MCP's authorization spec encourages Dynamic Client Registration (RFC 7591), which lets an AI client register itself with an authorization server automatically. That's convenient: a new assistant can connect without a human setting up credentials. It also means an attacker can register a client with a redirect address they control and get a real `client_id` in seconds. As Salt puts it, "In DCR, the client decides what to send."

Registration on its own isn't the bug. The point of Salt's research is that a registered client is only an identity, and each service then needed one more control to stop that identity from becoming account access. All three had a gap.

This matters beyond these three companies because many teams are shipping MCP servers quickly, often by bolting them onto an existing OAuth server built for a few hand-registered partners. Assumptions that held when every client was known in advance stop holding once any client can register.

## How the attack works

The common chain, per Salt:

1. The attacker registers a client on the service's open registration endpoint, with a redirect URI they control.
2. They build an authorization link with that client ID, their redirect URI and their own PKCE challenge, and send it to the victim.
3. The victim clicks. If they're logged in, the flow runs against the real service.
4. If nothing stops it, the victim's browser delivers an authorization code to the attacker, who exchanges it for an access token.

PKCE (Proof Key for Code Exchange) is supposed to stop stolen authorization codes being used. It doesn't help here because the attacker started the flow and holds the secret verifier.

The second flaw was different at each service:

- **Loose redirect checks.** The collaboration platform rejected an attacker's domain but accepted `https://attacker.com/.acme.com/`, because it looked for the trusted name somewhere in the URL instead of parsing the host. A logged-in victim saw no consent screen.
- **Consent open to cross-site requests.** The social network showed a consent screen, but a cross-site POST from the attacker's page could submit the approval step using the victim's session, which is classic CSRF (cross-site request forgery).
- **Consent shared across clients.** The payment service asked new users to approve unfamiliar clients, but treated a user's earlier approval of the official MCP integration as approval for the attacker's client. Users who had connected the official integration got no new prompt.

## My take

I've built MCP and OAuth-backed integrations for an agent platform, and these findings line up with where I've seen teams cut corners. Consent screens get skipped for logged-in users to "reduce friction". Redirect URIs get checked with `includes()` because a partner used a slightly different path. Shared OAuth infrastructure means one product's approval quietly covers another. None of these looked dangerous when the client list was a spreadsheet of five partners.

I think the most useful line in the report is Salt's conclusion that "a client that registered successfully is not a trusted client." Most OAuth servers implicitly trust their clients because, historically, a human vetted each one. Open registration breaks that model, and the rest of the server has to catch up.

I also agree with Salt that newer mechanisms such as Client ID Metadata Documents don't solve this alone, since an attacker can host a metadata document on their own domain. What fixes it is treating every self-registered client as untrusted until a user explicitly approves that specific client.

## What to do about it

**If you build or run an MCP server**, walk through Salt's checklist:

- Turn off open registration if you only support known clients, and pre-register those. If you must accept unknown clients, give them minimal scopes, rate-limit and expire registrations, and log every new one.
- Match redirect URIs exactly with a real URL parser, at registration and on every authorization request. Allow only HTTPS or loopback.
- Tie consent to the specific client ID, redirect URI and scopes. Never reuse approval across clients, even on shared infrastructure, and never auto-approve a dynamically registered client.
- Protect the consent step like any state-changing request: CSRF tokens, `state` validation, SameSite cookies and frame blocking.
- Keep tokens short-lived, least-privilege and bound to the right audience.
- Test as an attacker: odd redirect URI variants, cross-origin submissions, and a second client against an account that already approved the first.

If you're building an MCP server or exposing an API to AI assistants and want the OAuth flow reviewed before launch, that's part of my [MCP server development](/hire/mcp-server-development) work.

**For everyday users:** review the apps and AI integrations connected to your important accounts and revoke anything you don't recognise.

## What to watch next

- **Vendor disclosures.** If any of the three services publishes an advisory or a bug-bounty note, it will show how long these flows were exposed.
- **Spec guidance.** Watch whether MCP's authorization guidance gets stricter defaults on registration and per-client consent.
- **More findings.** Salt believes there are many more similar issues. With thousands of MCP servers live, expect a steady stream of these reports.
- **Client-side controls.** AI assistants could warn users when a connection request comes from an unfamiliar client, which would blunt the one-click part of this attack.
