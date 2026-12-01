---
title: "AWS re:Invent 2026 Rebuilds Its Developer Tools for Coding Agents"
description: "A new Amplify, shared Kiro Crews and the Project C2 bug finder show AWS designing for agents as users. What to try now, what to wait on, and where lock-in hides."
category: developer-tools
tags:
  - "aws"
  - "re:invent"
  - "ai agents"
  - "automated reasoning"
  - "developer experience"
createdAt: 2026-12-01T12:31:00.000Z
updatedAt: 2026-12-01T12:31:00.000Z
tldr: "AWS's re:Invent developer keynote launched a new Amplify that coding agents can deploy to, shared Kiro Crews for teams, and Project C2, a gated-preview bug finder that pairs AI with proofs. C2 is the most useful idea; Amplify is the one to read the fine print on."
keyTakeaways:
  - "The new AWS Amplify bundles managed hosting, a PostgreSQL-based database and auth, deploys with one command or a Git push, and has a free Basic plan with flat-rate plans from $20 a month."
  - "AWS does not label the new Amplify as generally available in its own post, and SiliconANGLE reports it as launching soon, so treat it as not yet production-ready."
  - "Project C2 combines agentic AI with automated reasoning to find concurrency bugs; AWS reports more than 800 bugs across 22 open-source projects, and access is a gated preview with no published pricing."
  - "Shared Kiro Crew gives a team one set of agents with its own identity, permissions and budget, and does not override repository approval rules."
  - "Teams should request C2 access for concurrency-heavy code, pilot Amplify on a throwaway app, and keep agent permissions scoped through policy rather than prompts."
sources:
  - title: "AWS builds new paths from idea to app for developers"
    url: "https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/"
    publisher: "AWS News Blog"
  - title: "Project C2: new AWS technique spots the rare bugs the most advanced models miss"
    url: "https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss"
    publisher: "Amazon"
  - title: "Project C2"
    url: "https://aws.amazon.com/ai/agentic-ai/c2/"
    publisher: "AWS"
  - title: "Kiro launches a shared, self-learning AI workspace to help teams ship software faster"
    url: "https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise"
    publisher: "Amazon"
  - title: "At re:Invent, AWS accelerates agentic coding with mathematical bug-hunting tools and self-learning agents"
    url: "https://siliconangle.com/2026/11/30/at-reinvent-aws-accelerates-agentic-coding-with-mathematical-bug-hunting-tools-and-self-learning-agents/"
    publisher: "SiliconANGLE"
---

AWS used the first day of re:Invent 2026 in Las Vegas to relaunch Amplify as a hosting, database and auth bundle that coding agents can deploy to, give teams a shared crew of Kiro agents, and open a gated preview of Project C2, a bug finder that backs AI with mathematical proofs. The common thread is that AWS now treats the coding agent as a primary user of its platform. The most valuable piece is the least flashy one: C2 is a serious attempt to check agent-written code, while Amplify is where teams should read the fine print.

## What happened

On 30 November 2026, AWS principal developer advocate Eric Johnson published a News Blog post covering the developer keynote. Its two headline launches were the new AWS Amplify and shared Kiro Crew for Teams. Amazon published separate posts on Kiro Crew and Project C2, and SiliconANGLE covered all three.

**Amplify.** Per AWS, the new Amplify puts managed hosting, a database and authentication in one place and takes an app "from code to a live URL in under a minute." You or your agent deploy with `aws amplifygen3 deploy` or a Git push. It recognises more than 15 frameworks, creates separate preview and production environments, and rolls back to a previous deployment in one step. The backend is serverless and built on PostgreSQL, Better Auth and PostgREST. The Basic plan is $0 a month with no time limit. Flat-rate plans start at $20 a month, and optional overages stop at a cap you set. AWS's post does not say whether it is generally available, and SiliconANGLE describes it as "launching soon," with staging environments in private preview.

**Kiro Crew for teams.** Kiro Crew already existed for individuals. The shared version gives a team one crew with common memory, skills and schedules. When someone corrects the crew, the correction can become a skill stored as a file anyone can read, edit or retire. Amazon says each crew has its own identity, permissions and inference budget, that its pull requests carry the crew's identity, and that adding teammates does not override repository approval rules. Amazon's post does not label shared crews GA or preview. It does say Kiro memory and enterprise management are generally available.

**Project C2.** Amazon's post, by Marc Brooker and Soonho Kong, says "Project C2 uses automated code reasoning to find bugs that even the most advanced AI models aren't finding." AWS reports more than 800 bugs across 22 popular open-source projects, shared with maintainers along with fixes. It also says it is applying the approach to Amazon Aurora, Amazon DynamoDB and Amazon EBS (Elastic Block Store), but it doesn't describe specific bugs in those services. The product page calls it a gated preview focused on concurrency bugs, with sign-up by invite request and no published pricing.

Two items often grouped with the keynote shipped earlier in the year. AWS's post lists Kiro Web, Kiro for iOS and Android, and Strands Harness among its 2026 launches. Strands Harness is a ready-made open-source agent that AWS says cost 28% less in tokens than other popular harnesses running the same models across six benchmarks.

## Why it matters

AWS spent twenty years designing for humans at a console. These launches target an agent that reads an API description, runs a CLI command and retries on failure. Amplify's APIs describe themselves to agents, and AWS ships an Amplify skill meant to cut down on agent retries. The Agent Toolkit for AWS gives agents AWS skills and guardrails. A coding agent can even open AWS sign-up and receive short-lived credentials when the human finishes in the browser.

The winner here is whoever owns the default path. If Claude Code, Cursor or Kiro reaches for Amplify when asked to "deploy this," AWS picks up apps that would otherwise have gone to a front-end host plus a database startup. The losers are those stitched-together stacks, and anyone who assumed agents would stay vendor-neutral.

## How C2-style verification works

Automated reasoning means using mathematical logic to prove that code always behaves a certain way, across every possible input and thread interleaving. Tests check a handful of cases. A proof covers all of them. The catch has always been the specification. Someone has to write down what "correct" means, and that work is slow and expert-heavy.

C2 hands the specification step to AI. Per Amazon, it reads the code and its documentation, infers what the system is meant to do, and then tries to prove that the implementation matches, using tools such as the Lean theorem prover. When the proof fails, either the inferred intent was wrong, so it refines it and loops, or there is a real bug. For each real bug it builds a test that reproduces the failure, rates severity, and then develops and proves a fix. One of AWS's examples is a Raft-based key-value store, where a leader could act on stale lease data. That is a time-of-check to time-of-use bug, and it could double-charge a customer.

This matters because concurrency bugs depend on timing, so they rarely show up in a diff or a unit test, which is exactly where AI reviewers look.

## My take

I think C2 is the most important announcement of the day, and the least likely to get attention. I run agent infrastructure in production, and the bugs that hurt us are rarely syntax. They are ordering problems: two retries racing, a timeout that fires after the work succeeded, state read before another writer finished. I wrote about one version of this in [safe retries after ambiguous tool timeouts](/research/safe-retry-ambiguous-tool-timeout). A tool that hands you a reproducing test for a race condition is worth far more than another reviewer that leaves style comments.

I'm not convinced by the headline number yet. "800 bugs in 22 projects" is self-reported, the projects aren't named, and Amazon gives no false-positive rate or severity breakdown. The reproducing test is the right safeguard, because a bug with a failing test is hard to argue with. I'd still want maintainers' own accounts before treating it as a result.

On Amplify, the design is better for portability than I expected. PostgreSQL, Better Auth and PostgREST are open tools, so your data model and queries aren't tied to a proprietary database. The lock-in sits elsewhere: the `amplifygen3` CLI, the environment model, the agent skill, and the habit of letting your agent default to one vendor. A $20 flat rate with a hard cap is good unit economics for small apps. AWS hasn't published what each tier includes, though, so I can't yet say what a busy app would cost.

Shared Kiro Crew gets one thing right that many agent products skip. The crew has its own identity and permissions, and humans still approve and merge. That is the separation I'd want.

## What to do about it

**For builders:** Request Project C2 access if you own concurrency-heavy code such as queues, caches, schedulers or anything with leases and retries. Pilot the new Amplify on a throwaway app, and confirm you can `pg_dump` your data and run the same backend elsewhere before you put anything real on it.

**For teams and companies:**

1. **Wait on Amplify for production** until AWS states general availability and publishes plan limits.
2. **Scope agent permissions with policy,** using the Agent Toolkit guardrails or Kiro's governance controls, and not with instructions in a prompt.
3. **Treat shared crew skills as code.** Review them, version them, and check who changed what.
4. **Measure agents on outcomes,** such as reverts, escaped bugs and cost per merged change, before widening their scope.

**For everyday users:** Nothing changes directly. If tools like C2 spread, apps should lose data less often.

## What to watch next

- **Amplify's availability and plan limits.** A GA label and a published table of what $20 a month buys will decide whether it is a real production option.
- **Independent confirmation of C2's bugs,** from maintainers of the 22 projects, plus C2's false-positive rate once preview users report back.
- **C2 pricing and language coverage.** Proof search is compute-heavy, so cost per repository will decide whether teams run it on every pull request or only before releases.
- **Today's CEO keynote,** for any wider access to C2 or GA dates for Amplify.
