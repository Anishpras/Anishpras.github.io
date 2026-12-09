---
title: "Anthropic Bans Cryptanalysis in Claude: Guardrails Hit Math Research"
description: "Anthropic updated its Usage Policy and shipped cryptanalysis safeguards on Opus 5.5, Fable 5.2 and Mythos 5.2. What the new blocks cover and miss."
category: security
tags:
  - "anthropic"
  - "claude"
  - "cryptanalysis"
  - "ai security"
  - "post-quantum cryptography"
createdAt: 2026-12-09T03:30:00.000Z
updatedAt: 2026-12-09T03:30:00.000Z
tldr: "Anthropic updated its Usage Policy on 8 December to ban using Claude to develop novel attacks on widely used cryptography, shipping active safeguards on Opus 5.5, Fable 5.2 and Mythos 5.2. Defensive engineering stays allowed, but false positives will hit adjacent math work."
keyTakeaways:
  - "On 8 December 2026, Anthropic prohibited using Claude to develop novel or improved methods to break widely used cryptography or solve the mathematical problems its security relies on."
  - "The expanded safeguards are live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2, apply to all customers including Cyber Verification Program members, and are expected to affect under 0.006% of Opus sessions."
  - "Everyday engineering work—adding encryption, fixing outdated cipher suites, patching weak random seeds and finding bugs in cryptography code—remains permitted."
  - "Anthropic warns the safeguards may block non-violative work in new cryptography design, number theory and computational complexity theory, and invites false-positive reports via /feedback in Claude Code."
  - "NIST reiterated on 3 December that its post-quantum standards remain secure, while warning it will soon publish a more aggressive deprecation timeline for quantum-vulnerable algorithms."
sources:
  - title: "Updates to our Usage Policy and cyber safeguards for cryptanalysis"
    url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis"
    publisher: "Anthropic (Claude Changelog)"
  - title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    publisher: "Anthropic"
  - title: "NIST Statement on Implications of Recent Research on Cryptographic Security"
    url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security"
    publisher: "NIST"
---

Anthropic updated its Usage Policy on 8 December 2026 and turned on active cryptanalysis safeguards across Claude Opus 5.5, Fable 5.2 and Mythos 5.2. The rule bans using Claude to develop new or improved methods for breaking widely deployed cryptography, and it applies to every customer with no carve-out for Anthropic's own Cyber Verification Program. That tells you two things at once: frontier model makers now treat mathematical cryptanalysis as a live dual-use risk, and teams relying on AI for security work need to separate routine implementation hygiene from frontier offensive research.

## What happened

In a changelog entry published on 8 December 2026, Anthropic announced both a Usage Policy update and expanded automated cyber safeguards across Claude, the Claude Platform and Claude Code. The company wrote: "Starting today, our Usage Policy will prohibit using Claude to develop novel or improved methods to break widely used cryptography, or to solve the mathematical problems its security relies on."

The technical controls are already live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2. Anthropic estimates they will affect less than 0.006% of sessions on Opus. Blocked requests will soon appear under a dedicated `cryptanalysis` category in logs and product surfaces. Unlike some earlier security tiers where vetted defenders get broader access, Anthropic stated explicitly that these safeguards apply to all customers, including participants in its Cyber Verification Program.

The scope covers research aimed at discovering new attacks against standard algorithms deployed today, their post-quantum replacements, and the design of secure communication protocols. At the same time, Anthropic drew a line around ordinary engineering work. Customers are still permitted to add encryption to an application, build non-cryptographic quantum algorithms, hunt for implementation bugs in cryptographic code, replace outdated cipher suites and fix weak random seeds.

Anthropic also acknowledged collateral friction. The safeguards can block legitimate work that overlaps with cryptanalysis, including designing new cryptographic schemes or researching number theory and computational complexity theory. Users who hit false positives in Claude Code are asked to report them through `/feedback`.

This policy change follows the joint statement Anthropic and OpenAI issued earlier this month confirming that both labs independently found mathematical weaknesses in parts of the cryptography protecting the internet while testing unreleased models. Both labs reported those findings to the US government, pulled their internal post-quantum cryptography (PQC) migrations forward to the first half of 2027, and pledged stronger safeguards on commercial and internal models. On 3 December, the National Institute of Standards and Technology (NIST) confirmed it had assessed Anthropic's research, stated it remains confident in its PQC standards, and said it will soon release a revised, more aggressive deprecation timeline for quantum-vulnerable encryption.

## Why it matters

Model-level guardrails are moving from broad consumer safety topics into narrow, high-consequence technical domains where intent is hard to infer from a prompt. A developer asking a coding agent to audit a TLS handshake library and a researcher probing a new attack against elliptic curve parameters share vocabulary, equations and code structures. Drawing an automated boundary between them without breaking ordinary software engineering is genuinely difficult.

The universal enforcement rule matters just as much. Keeping Cyber Verification Program members under the same cryptanalysis ceiling signals that Anthropic does not believe vetting customers alone is enough to contain mathematical breakthroughs once a model can assist with them. If an attack lowers the cost of breaking widely deployed public-key infrastructure, the blast radius hits every TLS endpoint, code-signing chain and encrypted archive on the internet, regardless of who held the API key.

For enterprise teams, the practical shift is operational. Security engineers who wire Claude into automated vulnerability-triage pipelines, CI review hooks or compliance tooling now have a new refusal category (`cryptanalysis`) to handle gracefully. More broadly, NIST's confirmation that deprecation timelines for legacy algorithms are being pulled forward means the real risk to your product is not a Claude refusal; it is still running cryptographic primitives whose retirement date just moved closer.

## How model-level cyber safeguards work

Modern model safeguards operate as a layered pipeline rather than a single prompt filter. Understanding those layers explains both why Anthropic expects under 0.006% of Opus sessions to be hit and why false positives still happen in adjacent math fields.

1. **Policy definition:** The provider specifies a narrow capability boundary—here, advancing attacks on deployed cryptography or solving the underlying hard math problems—rather than banning an entire topic like encryption.
2. **Runtime classification:** Separate classifier models or inference-time monitors inspect incoming prompts, multi-turn context and partial outputs. When a session crosses a risk threshold, the system blocks or steers the response and tags the event under a specific category such as `cryptanalysis`.
3. **Model-level refusal training:** Frontier weights themselves are trained to refuse requests that cross the boundary even when rephrased or broken into smaller sub-steps across a long coding session.
4. **Feedback and refinement:** Because pure mathematics, algorithm design and protocol verification share notation with cryptanalysis, classifiers inevitably over-trigger on benign edge cases. Providers collect false-positive reports to sharpen the decision boundary without opening bypasses.

The key limitation of every layer above is that safeguards only govern the hosted model you rent. They do not patch the deployed systems you run.

## My take

I think Anthropic made the right call shipping narrow, explicit policy language alongside a clear list of what stays allowed. Most production engineering teams do not need an LLM to invent cryptanalysis; they need it to spot hardcoded keys, bad nonce reuse, outdated TLS configs and broken certificate verification. Explicitly protecting those workflows keeps the guardrail useful instead of turning it into a blanket ban on anything mentioning RSA or elliptic curves.

Where I remain skeptical is treating model-level blocks as a primary defense for internet infrastructure. Even Anthropic and OpenAI noted in their joint statement that American labs are not the only research groups advancing AI, and cited Turing Award winner Shafi Goldwasser's point that slowing legitimate research does not stop adversaries from making similar discoveries. In my work as Head of Technology at BlockWill—where client-side encryption, key management and zero-knowledge workflows are the core product—you never bet data safety on hoping attackers lack a good tool. You bet on algorithms, key rotation and crypto-agility that still hold when attacker tooling gets stronger.

My prediction is that `cryptanalysis` is the first of several specialized refusal categories we will see across frontier APIs in 2027. Teams building automated security workflows on top of hosted models need to design for structured refusals, fallback routes and audit logging—because a silent failure inside an agent pipeline is far worse than a clear policy error.

## What to do about it

**For engineering and security teams:**

- Audit your cryptographic inventory now: TLS certificates, SSH keys, JWT signing keys, internal service tokens and long-lived encrypted backups. Assume NIST's revised deprecation schedule will compress your migration window.
- Separate defensive code review from experimental research in your agent prompts and toolchains. Frame tasks explicitly around implementation bugs, weak randomness, deprecated cipher suites and PQC migration so automated classifiers have clear context.
- Handle refusal categories in production agent code. Log blocked responses cleanly, surface the category to operators, and never let an unhandled model refusal trigger an infinite retry loop (a pattern I've written about in [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout)).

If you're deploying AI agents into security workflows or auditing how your systems handle keys, permissions and model boundaries, that's the kind of [AI agent security review](/hire/ai-security) I run for teams.

**For cryptography and academic researchers:**

- Expect false positives on number theory, complexity theory and novel scheme design when using Claude Opus 5.5, Fable 5.2 or Mythos 5.2, and log them through `/feedback` in Claude Code rather than trying to prompt around the classifier.

## What to watch next

- **NIST's revised deprecation timeline:** NIST stated on 3 December that it will soon publish a more aggressive retirement schedule for quantum-vulnerable algorithms; watch the exact cutoff dates for RSA and elliptic-curve signatures.
- **False-positive rates in developer tooling:** Whether enterprise security teams report friction on routine TLS, SSH and PQC migration work in Claude Code once the `cryptanalysis` tag rolls out across logs.
- **Matching policies from OpenAI and Google:** Both labs face the same mathematical capability curve; watch whether OpenAI publishes an equivalent cryptanalysis usage-policy block and customer-facing refusal category in the coming weeks.
- **H1 2027 migration milestones:** Both Anthropic and OpenAI committed to finishing their own PQC migrations in the first half of 2027, setting a visible benchmark for cloud and AI platform vendors.
