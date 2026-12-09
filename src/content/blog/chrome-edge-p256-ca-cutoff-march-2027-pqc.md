---
title: "Chrome and Edge Drop P-256 CA Keys in March 2027: PQC Goes Urgent"
description: "Chrome and Edge will stop trusting ECDSA P-256 CA keys on March 15, 2027. What drove the shift and what engineering teams need to replace."
category: security
tags:
  - "post-quantum cryptography"
  - "tls"
  - "chrome"
  - "microsoft edge"
  - "certificate authorities"
  - "browser security"
createdAt: 2026-12-07T03:30:00.000Z
updatedAt: 2026-12-07T03:30:00.000Z
tldr: "Chrome and Edge will stop trusting TLS certificates chaining to ECDSA P-256 certificate authority keys on March 15, 2027, hitting roughly a quarter of certs Chrome trusts today. Teams have about three months to audit chains and swap affected certificates."
keyTakeaways:
  - "Google Chrome and Microsoft Edge will stop trusting Transport Layer Security (TLS) certificates whose chain includes an ECDSA P-256 certificate authority key on March 15, 2027, showing a full-page warning on affected sites."
  - "Microsoft's cutoff also covers desktop applications built on Microsoft WebView2, expanding the blast radius beyond standard web browsers."
  - "The accelerated timeline follows a December 2 NSA advisory and a December 5 joint statement from OpenAI and Anthropic disclosing that unreleased AI models found mathematical weaknesses in some internet cryptography."
  - "Qualys estimates Chrome's P-256 CA cutoff covers about a quarter of the certificates Chrome trusts today, leaving roughly three months for certificate chain replacements."
  - "Teams should audit full certificate chains, migrate to CNSA 1.0 compliant CAs, turn on hybrid ML-KEM key agreement (X25519MLKEM768), and prepare for Merkle Tree Certificates in early 2027."
sources:
  - title: "Keeping HTTPS Connections Safe in Chrome"
    url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
    publisher: "Google"
  - title: "Post-quantum certificate changes coming to Microsoft Edge"
    url: "https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/"
    publisher: "Microsoft"
  - title: "OpenAI and Anthropic Step Forward as Source of NSA Crypto Warning"
    url: "https://www.infosecurity-magazine.com/news/openai-anthropic-crypto-weaknesses/"
    publisher: "Infosecurity Magazine"
  - title: "The Pre-Quantum Review: Seven Questions to Answer Before You Migrate"
    url: "https://blog.qualys.com/qualys-insights/2026/12/07/the-pre-quantum-review-seven-questions-to-answer-before-you-migrate"
    publisher: "Qualys"
---

Google Chrome and Microsoft Edge will stop trusting website certificates that chain to Elliptic Curve Digital Signature Algorithm (ECDSA) P-256 certificate authority keys on March 15, 2027. After that date, affected sites will show a full-page warning, including inside desktop apps using Microsoft WebView2. The three-month sprint follows a December 2 National Security Agency (NSA) advisory triggered by cryptographic weaknesses found with unreleased AI models at OpenAI and Anthropic.

## What happened

On December 3, 2026, Google's Chrome Security Team announced that Chrome will stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1) on March 15, 2027. Affected sites need replacement Transport Layer Security (TLS) certificates from a CA not using P-256 keys, ideally one compliant with Commercial National Security Algorithm Suite 1.0 (CNSA 1.0). Google said it has notified every impacted CA.

On December 4, Microsoft matched the March 15, 2027 cutoff for Edge and Microsoft WebView2 apps. Both browser makers urged operators to move server leaf keys off P-256 and turn on hybrid Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM) key agreement (`X25519MLKEM768`). Both also plan to support Merkle Tree Certificates (MTCs) for post-quantum authentication in early 2027, with Google noting interoperability testing is underway. On December 3, Infosecurity Magazine reports Mozilla said Firefox will favor P-384 over X25519 and P-256 when hybrid post-quantum key exchange is unavailable, while weighing interim steps for web certificates.

The push followed federal and AI lab disclosures. On December 2, the NSA told U.S. national security system owners to "immediately accelerate" post-quantum cryptography (PQC) migration. On December 3, the National Institute of Standards and Technology (NIST) said it "remains confident in the security of our post-quantum cryptography standards" and promised a faster retirement schedule for RSA and elliptic curves than its October NIST IR 8547 targets of 2030 deprecation and 2035 disallowance.

On December 5, OpenAI and Anthropic confirmed in a joint statement that their unreleased models drove the NSA warning. Researchers at both labs separately found mathematical weaknesses in some internet cryptography. They said the flaws had "always existed" and "aren't an immediate threat to the public," adding that NIST's PQC standards use different mathematics and are unaffected. Both labs pulled their own PQC migrations up to the first half of 2027. Neither the labs nor any browser maker named the affected algorithm, and no browser vendor said P-256 is broken.

## Why it matters

Qualys estimates Chrome's P-256 CA cutoff covers about a quarter of the certificates Chrome trusts today. Three months is unusually compressed: Qualys notes that retiring SHA-1 and older TLS versions each took about a decade, mostly because teams needed years to find legacy crypto and map what would break.

Because Microsoft enforces this through the Microsoft Trusted Root Program for Edge and WebView2, the impact reaches past public websites. Embedded web views in Windows apps, internal dashboards, and customer portals will hit full-page warnings if their chain ends at a P-256 CA.

The threat model has shifted too. PQC schedules used to track quantum hardware estimates, which were already falling: Qualys cites Google research cutting the estimated cost to break RSA-2048 from about 20 million noisy qubits in 2019 to under one million in May 2025. AI-assisted cryptanalysis now adds a second pressure. Separate from the December 5 disclosure, Anthropic published November 30 research from an internal Claude model showing a faster theoretical quantum attack on structured lattices; both the authors and the Cryptography Incident Review Group called its cost "galactic," so it does not break NIST's lattice standards, but it shows how fast automated cryptanalysis is moving.

## How TLS certificate chains and post-quantum upgrades work

When a browser opens an HTTPS connection, it verifies a chain of trust: your server's leaf certificate, signed by an intermediate CA, signed by a root CA in the browser's root store. March 15, 2027 targets the CA layer. If an intermediate or root CA in your chain uses ECDSA P-256, Chrome and Edge will block the site even if your own server's leaf key does not.

That cutoff sits inside two upgrade tracks Qualys calls "two clocks":

1. **Key exchange (the harvest clock):** Key exchange establishes the session encryption key. Attackers can record traffic today and decrypt it later if the math falls. Hybrid `X25519MLKEM768` pairs classical X25519 with post-quantum ML-KEM in TLS 1.3 so an attacker must break both. Qualys warns that supporting TLS 1.3 does not prove hybrid key exchange is active, and leaving fallbacks like TLS 1.0 open lets an attacker force a downgrade.
2. **Authentication (the forgery clock):** Certificate signatures prove server identity and can only be forged once an algorithm breaks, not retroactively. Moving from P-256 CAs to CNSA 1.0 chains strengthens signatures now, while full post-quantum web authentication waits for Merkle Tree Certificates (MTCs) in early 2027.

## My take

I think Chrome and Edge made the right call by setting a hard cutoff. Without a browser interstitial, certificate chain cleanup sits in enterprise backlogs for years. March 15, 2027 turns a distant federal timeline into a real engineering sprint.

I'm still skeptical of treating this cutoff as a completed post-quantum migration. Swapping a P-256 CA for a CNSA 1.0 CA is a classical interim move, and no vendor has confirmed whether P-256 was the algorithm OpenAI and Anthropic flagged. Withholding technical detail leaves defenders unable to independently size the risk.

That uncertainty is why cryptographic agility beats guessing which classical algorithm falls next. Working on client-side encryption and key management at BlockWill and running real-time voice and messaging infrastructure at Assistable AI has taught me that certificate outages rarely hit the main marketing site. They break webhook receivers, API subdomains, and third-party proxies nobody documented. For AI platforms carrying voice transcripts, financial data, or encrypted vaults that must stay secret for a decade, the harvest clock is already running. Turning on `X25519MLKEM768` at the edge is cheap insurance, and auditing CA chains before March prevents a self-inflicted outage.

## What to do about it

**For builders and platform engineers:**

- Audit the full TLS chain on every public domain, API endpoint, webhook receiver, and internal portal, checking intermediate and root CA keys alongside the leaf certificate.
- Replace any certificate chaining to an ECDSA P-256 CA with a CNSA 1.0 compliant CA through your provider or host before March 15, 2027.
- Move server leaf keys off P-256 where supported, turn on hybrid `X25519MLKEM768` key exchange on TLS 1.3 endpoints, and disable legacy TLS fallbacks.

**For engineering leaders and security teams:**

- Build a cryptographic inventory across the five surfaces Qualys flags: data in transit, data at rest, trust certificates and signing keys, libraries and runtimes, and hardware or firmware. Mark unmapped hops as unknown rather than passing.
- Track key exchange separately from signatures, starting with systems carrying data that must stay private for ten years or longer.
- Test automated certificate rotation now so Merkle Tree Certificates and updated NIST deadlines do not trigger fire drills in 2027.

If you're running AI agents or API backends and want an outside pass on transport security, key handling, and trust boundaries, that's part of the [AI security review](/hire/ai-security) I run for teams.

**For desktop and enterprise app teams:**

- Check Windows apps embedding Microsoft WebView2 and the endpoints they call, since Edge's March 15, 2027 cutoff applies to WebView2 traffic.

## What to watch next

- **NIST's revised retirement timeline**, promised on December 3, showing how far forward federal rules pull the 2030 deprecation and 2035 disallowance dates for RSA and elliptic curves.
- **Early 2027 Merkle Tree Certificate rollouts** in Chrome and Edge, including CA issuance readiness and Microsoft 365 Message center updates.
- **Mozilla's follow-up move** on whether Firefox sets a matching P-256 CA cutoff after outlining interim options on December 3.
- **March 15, 2027 enforcement day** across Chrome, Edge, and WebView2, when forgotten intermediate chains and pinned enterprise endpoints will surface immediately.
