---
title: "OpenAI and Anthropic Confirm Cryptography Weaknesses, Rush PQC to 2027"
description: "OpenAI and Anthropic confirmed unreleased AI models found math weaknesses in internet cryptography and moved their post-quantum migration to H1 2027."
category: security
tags:
  - "cryptography"
  - "post-quantum cryptography"
  - "openai"
  - "anthropic"
  - "ai security"
createdAt: 2026-12-05T03:30:00.000Z
updatedAt: 2026-12-05T03:30:00.000Z
tldr: "OpenAI and Anthropic confirmed on 5 December that unreleased models separately found mathematical weaknesses in widely used internet cryptography. Both labs moved their post-quantum migration to the first half of 2027 as browsers and cloud vendors tighten deadlines."
keyTakeaways:
  - "On 5 December 2026, OpenAI and Anthropic confirmed that unreleased models at both labs separately uncovered mathematical weaknesses in widely used internet cryptography."
  - "Both labs say NIST post-quantum standards are unaffected and there is no immediate public threat, while pulling their own migration forward to the first half of 2027."
  - "Neither lab named the affected algorithms, key sizes, attack costs, or whether quantum hardware is required, forcing defenders to plan around tightened vendor deadlines."
  - "Google Chrome will distrust ECDSA P-256 certificate authority keys on 15 March 2027, Let's Encrypt plans quantum-resistant certificates in early February 2027, and Cloudflare moved its target from 2029 to 2027."
  - "Engineering teams should inventory public-key dependencies now, audit certificate chains for P-256 keys, enable X25519MLKEM768 hybrid key agreement, and plan long-lived key rotations."
sources:
  - title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    publisher: "Anthropic"
  - title: "Joint statement from OpenAI and Anthropic on recent advances in cryptography"
    url: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
    publisher: "OpenAI"
  - title: "OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing"
    url: "https://thehackernews.com/2026/12/openai-and-anthropic-confirm.html"
    publisher: "The Hacker News"
  - title: "OpenAI and Anthropic say newfound cryptography vulnerabilities ‘aren’t an immediate threat’"
    url: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/"
    publisher: "TechCrunch"
  - title: "Anthropic and OpenAI Disclose Cryptographic Weaknesses"
    url: "https://postquantum.com/security-pqc/anthropic-openai-cryptography-weaknesses/"
    publisher: "PostQuantum"
---

On 5 December 2026, OpenAI and Anthropic confirmed in a joint statement that unreleased AI models at both labs separately found mathematical weaknesses in some of the cryptography securing the internet. Neither named the affected algorithms, and both said there is no immediate public threat, yet both pulled their post-quantum cryptography (PQC) migration forward by years to the first half of 2027. Browsers, certificate authorities, and cloud providers are already moving 2027 deadlines up, turning a long-range plan into immediate engineering work.

## What happened

In matching statements on 5 December, Anthropic and OpenAI said researchers at both labs separately discovered the flaws in recent months while testing unreleased models. "The weaknesses are in the underlying mathematics and have always existed," they wrote. Both said National Institute of Standards and Technology (NIST) post-quantum standards are unaffected and there is no immediate public threat.

The labs reported the findings promptly to the U.S. government and confirmed they prompted the 2 December warning from the U.S. National Security Agency (NSA). The NSA urged owners, operators, and vendors of National Security Systems to accelerate PQC migration immediately after disclosures from "Frontier SI companies" (Super Intelligence, the government's term for advanced AI), naming no lab or algorithm. The same day, the NSA, Office of the National Cyber Director (ONCD), and Cybersecurity and Infrastructure Security Agency (CISA) assessed that the advances "do not present an immediate and widespread threat," and nine tech companies—Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle—backed the guidance.

Press reports on 3 December added key context. The Financial Times identified OpenAI and Anthropic and cited two people who said RSA-2048 was not compromised. The New York Times reported that the NSA asked both labs to pause cryptography research and coordinate in small teams. NIST said it remained confident in its PQC standards and would publish an earlier retirement schedule for quantum-vulnerable algorithms. Ollie Whitehouse, chief technology officer (CTO) of the UK's National Cyber Security Centre (NCSC), called the discovery new and valid after a classified briefing, while keeping the NCSC's end-of-2030 target for top-priority migrations.

Both labs stressed these weaknesses are unrelated to Anthropic's four 30 November lattice cryptography papers on ML-KEM (CRYSTALS-Kyber) and ML-DSA (CRYSTALS-Dilithium), which the Cryptography Incident Review Group (CIRG) rated "galactic" in cost. OpenAI and Anthropic moved their own PQC migrations to the first half of 2027, with critical systems earlier, while restricting access, withholding methods and dates, tightening model security, and adding misuse safeguards.

## Why it matters

Two labs finding mathematical weaknesses independently with different unreleased models changes how teams must think about cryptographic timelines. As the statement noted, AI is improving quickly and American labs are not alone. Whether they found the same weakness or two separate ones, older public-key algorithms can now lose safety margin faster than standards cycles assumed.

Infrastructure providers moved within a day of the 2 December warning. On 3 December, Google Chrome announced it will stop trusting certificate authority (CA) keys using the Elliptic Curve Digital Signature Algorithm (ECDSA) P-256 on 15 March 2027, showing full-page warnings on sites still relying on them. Mozilla noted in its transition plans that it understands there has been a substantial advance in classical cryptanalysis against at least one widely used public-key system, though details were not shared with it. Both browsers recommend enabling hybrid key agreement with X25519MLKEM768.

Cloudflare moved its full PQC target from 2029 to 2027 under Project Quantum Leap, with chief executive Matthew Prince targeting most critical systems by the end of Q1 2027. Let's Encrypt plans quantum-resistant certificates in early February 2027. Speculation also outpaced verified facts: after Prince posted on X that anything using RSA or elliptic-curve cryptography could be affected—plus a deleted remark about RSA-2048—bitcoin and other cryptocurrencies sold off. Sociologist Zeynep Tufekci called the reaction overblown while arguing for accountability, standards, monitoring, and liability.

## How post-quantum cryptography migration works

A software implementation bug is fixed with a patch and occasional key rotation. A mathematical weakness sits inside the algorithm itself, so every system using that algorithm and vulnerable parameters shares the flaw until the algorithm is replaced. NIST's post-quantum standards rely on different mathematics, such as lattice problems, rather than the factoring and discrete-logarithm problems behind RSA and elliptic-curve cryptography.

Migration covers two threat models. First is harvest-now, decrypt-later: because these weaknesses have always existed, anyone recording encrypted traffic today could decrypt it later if an attack becomes practical. Hybrid key agreement like X25519MLKEM768 pairs a classical algorithm with a post-quantum one, protecting new Transport Layer Security (TLS) sessions so an attacker must break both. Previously recorded traffic stays exposed.

Second is signature forgery, where an attacker could forge certificates or software updates. Replacing signature schemes means rotating trust chains across certificate authorities, browsers, and client devices, which is why Chrome's 15 March 2027 P-256 cutoff creates a hard deadline. Crypto-agility—controlling algorithms and key sizes through versioned configuration instead of hardcoded assumptions—makes these transitions manageable.

## My take

I think the deadlines tell you far more than the reassuring phrasing. Saying there is no immediate public threat—or no "immediate and widespread threat"—still leaves room for an expensive, narrow attack usable by state actors, matching UK NCSC CTO Ollie Whitehouse expecting it to remain a national-security matter. When the two labs that saw the math pull migration to the first half of 2027 and Cloudflare moves from 2029 to 2027, that is a clear engineering signal, even if crypto markets jumped ahead of confirmed facts.

I'm more conflicted about the secrecy. Both labs cited 2012 Turing Award winner Shafi Goldwasser's 4 December argument that slowing legitimate research will not stop adversaries, and I agree pre-release testing is right. Still, withholding the algorithm, key size, attack cost, and whether classical or quantum hardware is required forces defenders like Mozilla and engineering teams to prioritize in the dark.

From my work on client-side encryption, zero-knowledge workflows, and key management at BlockWill, I also think teams underestimate where the hard work lives. Turning on hybrid key exchange at a load balancer or swapping a certificate is straightforward. Rotating stored encrypted archives, client-side key hierarchies, and vendor integrations without locking out users takes quarters of disciplined work. If your data must stay confidential for years, mid-2027 is already close.

## What to do about it

**For engineering and platform teams:**

- **Inventory public-key dependencies.** Map TLS certificates, API gateways, service authentication, code signing, and stored or client-side encryption, matching the NSA's CNSA 2.0 baseline guidance.
- **Audit certificate chains for ECDSA P-256 CA keys.** Check public endpoints ahead of Chrome's 15 March 2027 cutoff, and test Let's Encrypt's quantum-resistant certificates in early February 2027.
- **Enable hybrid key agreement.** Turn on X25519MLKEM768 across load balancers, proxies, and TLS stacks that support it.
- **Build crypto-agility into stored data.** Version key formats and encryption envelopes so algorithm upgrades run via configuration and background re-encryption.

If you're building AI systems or encrypted workflows and want a practical review of your key boundaries, threat model, and migration plan, that's the [AI security review](/hire/ai-security) I do for teams.

**For security leaders and CTOs:** separate hard near-term deadlines (early 2027 browser certificate changes) from slower transitions (stored encrypted data and vendor software). Ask critical vendors for written 2027 PQC timelines rather than vague reassurances.

**For everyday users:** keep browsers and operating systems updated to receive hybrid key exchange and new trust stores, and ignore unverified social media panic.

## What to watch next

- **NIST's accelerated retirement schedule**, expected soon after its 3 December announcement.
- **Early 2027 certificate milestones:** Let's Encrypt's early February 2027 rollout and Chrome's 15 March 2027 ECDSA P-256 CA cutoff.
- **Mid-2027 execution:** whether OpenAI, Anthropic, and Cloudflare hit their compressed critical-system targets in the first half of 2027.
- **Further disclosure or academic confirmation** clarifying which algorithms are affected and whether classical hardware shrinks their security margins.
