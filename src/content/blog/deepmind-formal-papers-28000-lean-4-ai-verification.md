---
title: "DeepMind's 28,000 Lean 4 Proofs: What Machine Checking Cannot Catch"
description: "Google DeepMind released nearly 28,000 AI-generated Lean 4 paper formalizations with an Expect Mistakes warning. What that teaches agent builders."
category: ai
tags:
  - "google deepmind"
  - "lean 4"
  - "formal verification"
  - "ai agents"
  - "agent reliability"
createdAt: 2026-12-06T13:30:00.000Z
updatedAt: 2026-12-06T13:30:00.000Z
tldr: "Google DeepMind published nearly 28,000 AI-generated Lean 4 formalizations on GitHub with an explicit Expect Mistakes warning. The release shows why machine-checked outputs still fail when the specification is wrong, a core problem for AI agents."
keyTakeaways:
  - "Google DeepMind published Formal Papers and PaperLib on GitHub starting 5 December 2026, covering roughly 27,940 AI-generated Lean 4 formalizations across 43 repositories."
  - "Every work compiles in Lean 4 without sorry placeholders, yet DeepMind's README warns readers to expect mistakes because valid proofs can still formalize the wrong statement."
  - "Unproved background theorems are tagged as megatheorems backed by private Lean axioms, making dependencies auditable while leaving misstated axioms unchecked by the kernel."
  - "The same boundary applies to production AI agents: passing a schema, compiler or guardrail check proves internal consistency, not that the agent matched real intent."
sources:
  - title: "Formal Papers & PaperLib"
    url: "https://github.com/google-deepmind/formal-papers/blob/main/README.md"
    publisher: "Google DeepMind"
  - title: "Google DeepMind Releases AI-Generated Lean Formalizations Of Nearly 28,000 Math And Computer Science Papers"
    url: "https://officechai.com/ai/google-deepmind-releases-ai-generated-lean-formalizations-of-nearly-28000-math-and-computer-science-papers/"
    publisher: "OfficeChai"
---

Google DeepMind has published nearly 28,000 AI-generated Lean 4 formalizations of mathematics and computer science papers onto GitHub, paired with a prominent "Expect Mistakes" warning in the README. Every file compiles through Lean 4's proof checker without skipped steps, yet the team still treats the corpus as an experimental artifact rather than verified truth. For teams shipping AI agents, the release highlights a core engineering boundary: passing an automated verifier does not mean an output matches the human specification.

## What happened

DeepMind published Formal Papers and a shared Lean 4 library called PaperLib on GitHub on 5 December 2026, then populated the remaining period repositories on 6 December, according to the changelog. OfficeChai reports that the code appeared without a blog post or paper, covering roughly 27,940 works across PaperLib and 42 companion repositories grouped by publication period from pre-1500 through 2026.

Each paper is a standalone Lake package with its own `lakefile.toml`, a `formalization.yaml` manifest, Lean files and a README mapping numbered results to Lean declarations. DeepMind enables `warn.sorry = true` and `warningAsError = true`, rejecting Lean's `sorry` placeholder for unproven steps. Underneath sits PaperLib, more than 85,000 Lean files built on Mathlib, TauCeti, cslib and cslib-frontier.

The collection skews heavily toward recent preprints. OfficeChai notes that over 90% of works date from 2021 onward—nearly 5,500 in the 2026 repository alone—while the earliest papers date from 2004 and older period repositories such as pre-1500, 1500s and 1800s are empty placeholders. DeepMind licenses the code under Apache License 2.0 and only formalizes permissively licensed works (Creative Commons CC BY and CC0, MIT, Apache 2.0 or public domain), leaving the corpus dominated by arXiv preprints.

Most projects include a "Formalization Notes" section logging translation snags. In the 2023 repository alone, more than 3,800 of 4,127 works carry these notes, according to OfficeChai. On a 2022 preprint on Bayesian learning for dynamic inference, the AI flagged two "repairable mathematical discrepancies," building Lean counterexamples for an unstated minimum-existence assumption and an implicit switch from per-round to shared probability kernels before proving adjusted results.

## Why it matters

Formalizing a single major theorem manually has historically taken mathematicians months or years. Generating nearly 28,000 compiling formalizations shifts formal math from manual craft to batch production.

It also lands inside an accelerating push across AI labs to pair models with proof assistants. OfficeChai notes DeepMind's recent AlphaProof Nexus, an agent that solved nine open Erdős problems with Lean-verified proofs, alongside Anthropic's Claude spending 11 days autonomously producing a computer-checked proof of Fermat's Last Theorem and OpenAI releasing more than 300 mathematical results from an internal model, only some with Lean formalizations.

That volume is straining human review. Mathematical submissions to arXiv rose sharply above trend in 2026, and OfficeChai cites Terence Tao and 24 other Fields Medal winners warning that AI labs' race to solve famous problems is misaligned with mathematics. DeepMind's README pushes back directly on social-media claims that the release audits published math, stating, "Our goal is to build reusable Lean libraries, not to audit the mathematical literature."

For engineering teams outside math, the mechanism is familiar. When AI collapses the cost of generating machine-checked artifacts, human specification review immediately becomes the bottleneck.

## How Lean 4 formal verification works

Lean 4 uses a small, strict kernel to check every logical step from stated definitions and hypotheses to a theorem's conclusion. When a project compiles without `sorry`, the kernel guarantees that the conclusion follows strictly from the declarations in the file.

That guarantee ends at the translation boundary, leaving three failure modes that DeepMind documents in its README:

1. **Formalization drift:** An AI translating informal prose can misstate, oversimplify or specialize a definition. Lean will certify a valid proof of the wrong theorem, or a valid counterexample to a claim the paper never made.
2. **Unchecked axioms:** Papers often cite established results whose proofs require deep missing theory. Rather than proving every prerequisite, PaperLib declares those results as "megatheorems"—tagged declarations (`@[megatheorem]`, with dependents tagged `@[megatheorem_corollary]`) backed by private Lean axioms. Lean's `lake exe axioms` and `#print axioms` commands record exact dependencies in `formalization.yaml`, and proving a megatheorem later discharges the axiom automatically. Until then, any error inside a megatheorem statement escapes proof checking and can affect every downstream result.
3. **Version skew:** Formalizing an earlier arXiv draft rather than the latest revision produces a valid proof or discrepancy note against an outdated specification.

Every one of those failures still passes the compiler cleanly.

## My take

I respect how blunt DeepMind's README is. Putting "Formalization Accuracy: Expect Mistakes" near the top, recording axiom dependencies in machine-readable manifests and refusing to frame the release as a literature audit shows stronger engineering discipline than most AI launches.

From running omnichannel AI agents in production, Lean 4's boundary looks identical to the bugs that hurt teams shipping agents. Engineers lean on deterministic checks—typed tool arguments, schema validation, compiler passes and policy filters—for good reason. What those checks verify is internal consistency against the rules you wrote down, not whether those rules match what the caller or business actually wanted.

An agent can pass every schema check, execute a valid tool call and return a clean reply while quietly assuming an edge case the user never agreed to. That is the operational twin of proving a subtly altered theorem in Lean. I have seen a related gap in my reliability research on [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout): the mechanical layer reports success while real-world state drifts from the intended contract.

DeepMind's design choices here are worth copying in agent stacks. Turning `warn.sorry` into a hard error is fail-closed engineering: reject silent placeholders before they move downstream. Tagging unproved assumptions as `@[megatheorem]` and tracking them in `formalization.yaml` is even better. Most agent codebases bury assumptions inside prompts and fallbacks where nobody can trace which outputs relied on them. Making unverified dependencies explicit and queryable keeps automated scale from turning into unmaintainable debt.

## What to do about it

**For AI agent builders:**

- Separate internal checks from specification fidelity. Treat passing a compiler, schema check or guardrail as a baseline gate, not proof that an agent fulfilled user intent.
- Default to fail-closed validation like DeepMind's `warningAsError` rule on `sorry`. Block partial tool outputs and placeholder fields instead of letting them propagate silently.
- Track unverified dependencies explicitly. When an agent falls back to a default assumption, cached policy or unchecked third-party response, record that dependency on the output so you can audit and retire it later.

If you are trying to make production voice or chat agents hold up under strict tool contracts and edge cases, that is the architecture work I do in [voice AI agent development](/hire/voice-ai-agents).

**For engineering and research teams using Formal Papers:**

- Treat PaperLib as a starting scaffold, not ground truth. Verify Lean definitions against the latest source paper and run `lake exe axioms` before depending on any theorem.
- Do not cite an AI-generated "Formalization Notes" entry as a flaw in a paper without checking the paper's current version and implicit conventions.

## What to watch next

- **Upstream adoption in Mathlib:** DeepMind plans to retire PaperLib modules as Mathlib, TauCeti and cslib expand. Watch how much of the 85,000-file library passes community review.
- **Discrepancy versus misformalization rates:** DeepMind added GitHub issue templates for reporting bad formalizations and megatheorem errors. Author feedback will show how often AI notes catch real gaps versus translation mistakes.
- **Pipeline and cost disclosure:** DeepMind shipped the repositories without a paper covering its generation pipeline, cost per paper or verification pass rate. Those figures will clarify the unit economics of corpus-scale formalization.
- **Megatheorem discharge pace:** How fast the community proves or fixes tagged axioms will show whether Formal Papers becomes active infrastructure or a static archive.
