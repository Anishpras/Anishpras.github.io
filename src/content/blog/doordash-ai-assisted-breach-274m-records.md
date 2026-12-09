---
title: "DoorDash AI-Assisted Breach Exposes Up to 274M User Records"
description: "An AI-assisted hack at DoorDash allegedly exposed 273M to 274M emails and delivery addresses. Why automated tools punish broad historical data retention."
category: security
tags:
  - "doordash"
  - "data breach"
  - "ai-assisted cyberattacks"
  - "data retention"
  - "privacy"
createdAt: 2026-12-06T11:00:00.000Z
updatedAt: 2026-12-06T11:00:00.000Z
tldr: "Hackers used AI tools to access DoorDash systems from 22 October to 25 November, with Have I Been Pwned reporting 273–274M exposed emails against 56M monthly active users. Automated attack tooling turns long-term data retention into a massive blast radius."
keyTakeaways:
  - "DoorDash disclosed that intruders held access to its systems from 22 October to 25 November 2026 after using AI tools to exploit an unspecified vulnerability."
  - "Have I Been Pwned reviewed a 281-million-row file containing internal DoorDash customer IDs and roughly 273 to 274 million email addresses, nearly half new to its database."
  - "A hacking group called The Cabal claimed over 300 million stolen records on a Tor leak site and released a 6.9-million-record sample; DoorDash has not validated those claims."
  - "Exposed fields include names, emails, phone numbers, delivery addresses, and some Dasher delivery data, while DoorDash says passwords, payment cards, government IDs, driver's licences, and full bank details were unaffected."
  - "With 56 million monthly active users and up to 274 million exposed emails, keeping historical customer records reachable from live systems multiplied the breach nearly fivefold."
sources:
  - title: "DoorDash data breach leaks over 273M users' addresses"
    url: "https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/"
    publisher: "TechCrunch"
  - title: "274 Million Emails Potentially Impacted by DoorDash Data Breach"
    url: "https://www.securityweek.com/274-million-emails-potentially-impacted-by-doordash-data-breach/"
    publisher: "SecurityWeek"
---

DoorDash disclosed that attackers used artificial intelligence (AI) tools to access its systems between 22 October and 25 November, exposing customer contact details and delivery addresses. Breach notification service Have I Been Pwned (HIBP) reports that the stolen file covers more than 273 million customers and roughly 274 million email addresses, even though DoorDash has 56 million monthly active users. Automated attack tooling lowers the cost of finding a way in, which turns broad historical data retention into a fivefold blast radius.

## What happened

DoorDash confirmed that intruders held access to its systems from 22 October to 25 November. In a statement reported by TechCrunch, the food and grocery delivery company said hackers "used AI tools to gain access to information about our users" by exploiting an unspecified vulnerability. According to SecurityWeek, DoorDash said it contained the intrusion immediately upon detection, patched the affected systems, and notified the Federal Bureau of Investigation (FBI).

Attackers accessed customer names, email addresses, phone numbers, and drop-off locations and delivery addresses. SecurityWeek reports that some delivery information for Dashers was also compromised. DoorDash underlined that no full bank account details, government ID numbers, driver's licence numbers, payment card details, or passwords were affected, and previously said only an email address was exposed for most impacted users.

DoorDash has not disclosed how many people were affected, has not identified the attackers or their motive, and declined to confirm or dispute external counts. An emerging group calling itself The Cabal listed DoorDash on a Tor leak site, claiming more than 300 million stolen records, and published a sample of roughly 6.9 million records containing names, email addresses, email Message-Digest 5 (MD5) hashes, and phone numbers, according to SecurityWeek. HIBP, run by security researcher Troy Hunt, obtained a 281-million-row file containing internal DoorDash customer IDs. TechCrunch reports that HIBP's copy affects more than 273 million customers; SecurityWeek puts the figure at approximately 274 million email addresses, nearly half never seen in prior breaches tracked by HIBP.

DoorDash said it directly notified affected users as required, though coverage appears uneven. SecurityWeek reports that Hunt said his wife and son received no direct notice despite their email addresses appearing in the breached data. TechCrunch notes this is DoorDash's second known breach, after a 2019 disclosure involving 4.9 million customer, worker, and merchant records.

## Why it matters

Comparing 56 million monthly active users, cited by SecurityWeek, with a 281-million-row file covering up to 274 million email addresses points straight at data retention. Most entries in that dump are not active weekly diners, but years of one-off sign-ups, churned accounts, and past delivery records left reachable inside production systems.

The exposed fields also carry real physical-world risk. Listing what was not stolen — cards, passwords, government IDs — makes the incident sound routine. TechCrunch notes why it is not: drop-off addresses show where people live or work. Pairing locations with names, phone numbers, emails, and internal customer IDs gives phishers and impersonators accurate personal profiles, and nearly half of those email addresses were new to HIBP.

If HIBP's founder found his own family's addresses in the leak without receiving a notice from DoorDash, users cannot treat silence from a vendor as confirmation they were spared.

## How AI-assisted exploitation works

TechCrunch notes that AI-powered hacks have grown more common this year as open-source penetration tools pair AI models with automated scanners and exploitation scripts. Traditionally, a human operator spends hours mapping exposed application programming interface (API) endpoints, reading error responses, and writing custom scripts to probe weak authentication or missing access checks.

An AI-assisted tool compresses that loop. The model inspects responses, adjusts payloads, and retries continuously across a large attack surface. As TechCrunch explains, these tools often trade stealth for speed, hitting targets with high-volume request floods such as rapid password guesses and automated vulnerability probes.

Loud traffic should make detection easier, yet loose rate limits or an unmonitored endpoint let a fast tool find a crack anyway. Once inside, automation can paginate through records at machine speed. Over a 34-day window like 22 October to 25 November, even throttled scraping can drain hundreds of millions of rows when a compromised service can query historical tables.

The Cabal's 6.9-million-record sample also included email MD5 hashes alongside plaintext contact details. Because MD5 produces the same digest for a given email every time, attackers can cross-reference users across leaked datasets even when plaintext addresses are absent.

## My take

I think focusing on the "AI-assisted" label misses the deeper engineering failure. According to TechCrunch, DoorDash said it is expanding its own use of AI to find and fix vulnerabilities. That makes sense as one defensive layer, yet faster scanning does not shrink the target sitting behind the perimeter.

When I work on privacy architecture at BlockWill, the core assumption behind client-side encryption and zero-knowledge workflows is straightforward: expect a server or API to fail eventually, and limit what an intruder can read. A delivery app needs an address to drop off tonight's order. I am not convinced a production path reachable through one bug needs live read access to up to 274 million historical accounts and drop-off locations.

I am also skeptical when companies lean on "no passwords or payment cards were affected." In my research on [how minimal data releases can leak hidden attributes](/research/minimal-findings-hidden-attribute), stripped-down fields reveal far more once combined or joined with outside data. A name, phone number, email address, and home or work location is already sensitive enough to cause harm.

Until teams treat old customer tables as liability rather than harmless archive data, automated attack tools will keep turning single bugs into nine-figure leaks.

## What to do about it

**For engineers and platform teams:**

- Enforce strict retention schedules on personal and location records. Purge or move inactive accounts and historical delivery addresses out of hot, application-reachable databases once billing and legal windows close.
- Rate-limit and alert on high-volume probing. Because AI-assisted tools often trade stealth for speed, spikes in failed logins, endpoint enumeration, or bulk pagination should trigger automated blocks early rather than weeks later.
- Cap query blast radius. No single service credential should be able to read 281 million customer rows without hitting row limits and paging an on-call responder.
- Treat unsalted hashes like MD5 email digests as personal data, not anonymisation.

If your team is hardening production APIs, data-minimisation boundaries, or defences against automated attacks, that is the [AI security and privacy review](/hire/ai-security) I run for engineering teams.

**For security and privacy leaders:**

- Audit breach-notification scoping so legacy and inactive accounts are not excluded when notices go out.
- Classify physical delivery addresses and contact graphs as high-sensitivity data when setting access controls and encryption tiers.

**For DoorDash customers and Dashers:**

- Check your email address on Have I Been Pwned rather than waiting for a direct email from DoorDash.
- Watch for phishing emails, texts, or calls that cite your real name, phone number, or a past delivery address to seem authentic.

## What to watch next

- **Official impact figures:** whether DoorDash confirms how many users were affected in regulatory filings, and explains why direct notices missed accounts found in HIBP's file.
- **Root-cause details:** whether DoorDash or independent researchers disclose the vulnerability exploited between 22 October and 25 November and why detection took over a month.
- **The Cabal's remaining claims:** whether more of the 300 million records the group claims to hold surface online, and how closely they match HIBP's 281-million-row file.
- **Retention pressure:** whether regulators and consumer platforms begin treating multi-year storage of inactive location histories as an avoidable breach multiplier.
