---
title: "Microsoft Puts a CAPTCHA in Front of Entra SMS and Voice MFA"
description: "Entra ID now asks some users to solve an Arkose Labs CAPTCHA before it sends an SMS code or places a call. The target is toll fraud, not account takeover."
category: security
tags:
  - "microsoft entra id"
  - "mfa"
  - "sms pumping"
  - "toll fraud"
  - "passkeys"
createdAt: 2026-12-02T12:34:00.000Z
updatedAt: 2026-12-02T12:34:00.000Z
tldr: "Entra ID is adding a risk-based CAPTCHA before SMS and voice MFA to stop bots from triggering paid messages and calls. It is a fraud control on a cost channel, and a reminder that phone-based MFA is being retired anyway."
keyTakeaways:
  - "Since mid-November 2026, Entra ID may show an Arkose Labs CAPTCHA before it sends an SMS code or places a voice call for MFA, but only on attempts flagged as high risk."
  - "Microsoft says the safeguard targets telephony fraud such as International Revenue Share Fraud (IRSF), where attackers profit from pumping traffic to phone numbers."
  - "Networks that block or inspect arkoselabs.com traffic can stop users from finishing SMS or voice MFA, so firewall and proxy rules need checking now."
  - "Microsoft-provided SMS and voice MFA retires for most workforce users on 1 February 2027, and for Global Administrators and external users on 1 July 2027."
  - "Any product that sends a text or places a call on behalf of an unauthenticated request has the same exposure and should rate-limit, restrict countries and watch spend per destination."
sources:
  - title: "Risk-based anti-bot verification (CAPTCHA) for telephony-based sign-in"
    url: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-telephony-risk-based-captcha"
    publisher: "Microsoft Learn"
  - title: "Microsoft rolls out Entra ID MFA checks to block automated fraud"
    url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-entra-id-gets-mfa-anti-bot-checks-to-block-automated-fraud/"
    publisher: "BleepingComputer"
  - title: "Understanding telephony fraud risk for Microsoft Entra multifactor authentication"
    url: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-telephony-fraud"
    publisher: "Microsoft Learn"
  - title: "FAQ for Microsoft-provided SMS and voice retirement"
    url: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement-faq"
    publisher: "Microsoft Learn"
  - title: "MC1551151 - Microsoft Entra ID: Risk-based anti-bot verification (CAPTCHA) for SMS and voice multi-factor authentication"
    url: "https://mc.merill.net/message/MC1551151"
    publisher: "Microsoft 365 Message Center (merill.net mirror)"
---

Microsoft Entra ID, the identity service behind Microsoft 365 sign-ins, now asks some users to solve a CAPTCHA before it sends a multi-factor authentication (MFA) code by text or places a verification call. The check targets bots that trigger those messages to make money from phone billing, not attackers trying to break into accounts. I think that framing matters more than the feature: every SMS and voice call you send on behalf of an unauthenticated request is a cost you can be made to pay.

## What happened

BleepingComputer reported on 1 December 2026 that Microsoft is rolling out "risk-based CAPTCHA verification for SMS and voice MFA" in Entra ID. The change was announced to administrators in Microsoft 365 Message Center post MC1551151, first published on 13 November and last updated on 19 November, with a worldwide rollout starting in mid-November.

According to Microsoft's documentation, the flow works like this:

- Before Entra ID sends an SMS code or places a voice call, some users may see an anti-bot challenge in a dialog.
- The challenge is provided by Arkose Labs.
- It is risk-based and uses client behaviour signals, so most sign-ins won't see it. The Message Center post says it appears only for attempts that "meet sufficiently high-risk thresholds".
- Microsoft does not publish the criteria that decide when the challenge is shown.

Microsoft's stated reason is telephony fraud, specifically International Revenue Share Fraud (IRSF). The company's telephony fraud page says attackers profit through a technique called traffic pumping, which "targets multifactor authentication systems" and causes inflated charges and unreliable service.

There is an operational catch. If a firewall, proxy or web filter blocks Arkose Labs, the challenge may not load and the user can't finish SMS or voice MFA. Microsoft asks admins to allow outbound HTTPS on port 443 to `arkoselabs.com` and `*.arkoselabs.com`, and to exclude both from TLS inspection.

All of this sits on top of a bigger change. Microsoft-provided SMS and voice MFA retires on 1 February 2027 for most workforce users, and on 1 July 2027 for Global Administrators and external users. The Message Center post says the CAPTCHA "is separate from" that retirement and doesn't move its dates.

## Why it matters

Most MFA coverage is about account takeover. This change is about money. Each text message and each voice call has a carrier cost, and to certain destinations that cost is high. If a bot can type random phone numbers into a sign-in or verification form, the service operator pays for every message, and someone further down the billing chain may get a share of that payment.

Today Microsoft delivers these messages itself, so it has a direct reason to put a gate in front of them. The losers are users on locked-down corporate networks, who may now hit a challenge that won't load, and help desks fielding those tickets.

The bigger signal is the direction of travel. Microsoft is adding friction to SMS and voice while making passkeys the default and setting retirement dates. Its retirement FAQ calls SMS and voice "among the most vulnerable authentication methods available today". Organisations that still need phone-based MFA after retirement will have to contract a telephony provider through the Microsoft Security Store, and Microsoft confirms those providers charge for it. The cost of SMS MFA is moving from Microsoft's books to the customer's.

## How SMS pumping and toll fraud work

The general scheme, as Microsoft describes IRSF, is simple. Phone networks pay each other to carry and deliver traffic. Some number ranges, often on small or loosely regulated international networks, earn a meaningful fee for every message or call they receive. A fraudster who controls or has a revenue-share deal on those numbers wants as much traffic sent to them as possible.

Any public form that sends a text or places a call is a free trigger. The attacker scripts thousands of requests to "send me a code" with their own premium-rate numbers. The service sends the messages, the carriers bill the service, and part of that revenue flows back to the fraudster. No account needs to be compromised for this to work.

This is why the defences look different from normal login security:

1. **Prove a human is present before spending money.** That is what the CAPTCHA does: it sits before the send, not after.
2. **Limit where you send.** Microsoft's own advice for its customer identity products includes removing country codes that aren't relevant to your users.
3. **Throttle.** Microsoft says it may temporarily throttle when it sees excessive requests from a region, phone or user, and that these usually clear within hours to days.
4. **Watch spend.** Microsoft tells customers to check that telecom usage matches how their users actually behave.

## My take

I think this is a sensible, overdue control, and I'd rather see it before the send than as a refund dispute after the bill arrives. The part I'm less keen on is that Microsoft doesn't publish the risk criteria. I understand why, since publishing them would help attackers tune around them. But it means admins can't predict who will be challenged, and a challenge that fails silently behind a proxy looks to a user exactly like "MFA is broken".

The platform I work on at Assistable AI sends SMS and places voice calls as part of normal conversations, so I treat every outbound message as a line item, not a free side effect. When we moved our stack in-house and brought operating cost from roughly $50K a month to under $8K, the lesson was that cost leaks hide in channels nobody owns. A sign-up or verification form that will send a text to any number on request is exactly that kind of leak. It shows up as an invoice, not an incident.

The deeper point is that SMS MFA was always two problems at once: weak protection against phishing, and a paid channel anyone can trigger. Microsoft is fixing the second one with a CAPTCHA and the first by retiring the method. The second fix is a stopgap; I'd treat it that way.

This connects to last week's [1Password GitHub account breach](/blog/1password-github-account-breach), where I argued developer accounts need phishing-resistant MFA. The same logic applies here: passkeys or hardware keys remove both the phishing risk and the telephony bill.

## What to do about it

**For Entra ID admins:**

- Allow `arkoselabs.com` and `*.arkoselabs.com` over HTTPS on port 443, make sure category filtering doesn't override that rule, and exclude both domains from TLS inspection.
- Tell the help desk that a CAPTCHA before an SMS or call is expected, and that "the box won't load" is probably a network rule.
- Run Microsoft's [SMS/voice usage scanner](https://github.com/microsoft/entra-sms-voice-usage-analyzer) to find who still relies on phone MFA, and start moving them to passkeys before 1 February 2027.
- If you genuinely need SMS or voice after retirement, budget for a telephony provider now. Microsoft says pricing varies by provider and region.

**For teams building products that send codes or calls:**

- Put a bot check or proof-of-work in front of any unauthenticated action that sends a message, and rate-limit per IP, per device and per destination number.
- Allowlist the countries you actually serve. Block premium and unusual number ranges by default.
- Alert on spend per destination country, not just total spend. A pumping attack would typically look like a sudden spike to a country you rarely send to.
- Offer authenticator apps or passkeys so SMS is a fallback rather than the default.

**For everyday users:** if you see a puzzle before your Microsoft sign-in code arrives, it is expected. If your organisation lets you, register a passkey and stop depending on texts.

## What to watch next

- **Help desk noise in December.** If corporate proxies widely block Arkose, expect admin complaints and possibly more Microsoft guidance.
- **1 February 2027.** The retirement date for most users. Whether Microsoft holds it, or adds exceptions, will show how ready tenants really are.
- **Telephony provider pricing.** As more providers join the Security Store, the real per-message cost of keeping SMS MFA will become visible to customers for the first time.
- **External ID.** Microsoft says changes for its customer identity product come "next year" with a separate announcement. That is where consumer apps, and the biggest pumping exposure, live.
