---
title: "If a stablecoin issuer fails, who pays? The FDIC wants an answer"
description: "FDIC Chairman Travis Hill told the House the GENIUS Act leaves stablecoin issuer failures half-designed. What happens to holders' money, and what fintechs should check."
category: fintech
tags:
  - "stablecoins"
  - "genius act"
  - "fdic"
  - "occ"
  - "bank resolution"
createdAt: 2026-12-02T12:32:00.000Z
updatedAt: 2026-12-02T12:32:00.000Z
tldr: "At a 1 December House hearing, FDIC Chairman Travis Hill said the GENIUS Act leaves open how a failed stablecoin issuer that is an uninsured national bank would be resolved and paid for, and asked Congress to keep the Deposit Insurance Fund out of it."
keyTakeaways:
  - "Hill's written testimony says nonbank issuers, including subsidiaries of insured banks, will generally go through the Bankruptcy Code, while the FDIC appears to be on the hook for issuers that are uninsured national banks."
  - "Hill wants technical amendments from Congress and says the Deposit Insurance Fund, paid for by insured banks, should not fund those resolutions."
  - "The FDIC's proposed rules say reserves backing a stablecoin are not insured on a pass-through basis to coin holders."
  - "The GENIUS Act gives holders priority on reserves in insolvency, but legal scholars disagree about how strong that priority is in practice."
  - "Fintechs should check each issuer's charter type, redemption terms, reserve reports and their own plan for a frozen issuer."
sources:
  - title: "Oversight of Prudential Regulators (Statement by Travis Hill, Chairman, FDIC)"
    url: "https://www.fdic.gov/news/speeches/2026/oversight-prudential-regulators-0"
    publisher: "FDIC"
  - title: "FDIC, OCC ask Congress to clarify stablecoin issuer resolutions, core provider enforcement"
    url: "http://bankingjournal.aba.com/2026/12/fdic-occ-ask-congress-to-clarify-stablecoin-issuer-resolutions-core-provider-enforcement/"
    publisher: "ABA Banking Journal"
  - title: "FDIC's Hill asks Congress to protect DIF from stablecoin failure"
    url: "https://www.americanbanker.com/news/fdic-s-hill-asks-congress-to-protect-dif-from-stablecoin-failure"
    publisher: "American Banker"
  - title: "The GENIUS Act of 2025: Stablecoin Legislation Adopted in the US"
    url: "https://www.lw.com/admin/upload/SiteAttachments/The-GENIUS-Act-of-2025-Stablecoin-Legislation-Adopted-in-the-US.pdf"
    publisher: "Latham & Watkins"
  - title: "The Proposed GENIUS Act Raises Concerns Over Insolvency Provisions"
    url: "https://www.morganlewis.com/pubs/2025/07/the-proposed-genius-act-raises-concerns-over-insolvency-provisions"
    publisher: "Morgan Lewis"
  - title: "Sorry to Break It to You Geniuses: Under the GENIUS Act the Holders of Stablecoins Actually Have FIFTH Priority in an Issuer Bankruptcy"
    url: "https://creditslips.org/2025/12/02/sorry-to-break-it-to-you-geniuses-under-the-genius-act-the-holders-of-stablecoins-actually-have-fifth-priority-in-an-issuer-bankruptcy/"
    publisher: "Credit Slips"
---

On 1 December 2026, FDIC Chairman Travis Hill told the House Financial Services Committee that the GENIUS Act, the US stablecoin law, does not say clearly how a failed stablecoin issuer that is an uninsured national bank would be wound down, or who would pay for it. He asked Congress to fix that and to keep the Deposit Insurance Fund out of it. If you hold stablecoins, or build products on them, this is the question that matters most and gets discussed least: what happens to the money on the day the issuer stops redeeming.

## What happened

The FDIC, the Office of the Comptroller of the Currency (OCC), the Federal Reserve and the National Credit Union Administration testified at an oversight hearing that ran about three hours, according to ABA Banking Journal.

Hill's written testimony splits stablecoin issuers into two failure paths. Nonbank payment stablecoin issuers, including issuers that are subsidiaries of insured banks, will generally be resolved under the US Bankruptcy Code. But section 11(g) of the Act, in Hill's reading, "suggests that a payment stablecoin issuer that is an uninsured national bank will be resolved by the FDIC." He wrote that the law leaves many questions open on how that would work, said the FDIC is considering a rulemaking to make its approach transparent, and asked Congress for technical amendments.

His main objection is about money. The Deposit Insurance Fund (DIF) is paid for by insured banks, not by uninsured ones, so in his view it should not fund the resolution of an uninsured stablecoin issuer. American Banker framed the story the same way, and noted that lawmakers at the same hearing were also asking about the cost to the DIF of a bank of nearly $6 billion that failed the previous Friday.

Comptroller Jonathan Gould asked Congress for different things: an explicit statement that regulators can supervise and take enforcement action against core processors and other third-party providers under the Bank Service Company Act, clarity that the OCC can bring enforcement cases in federal district court, and passage of the FIRM Act, which would remove reputation risk as a basis for supervision. ABA Banking Journal reports that the FDIC and OCC expect most GENIUS Act rules to be in place by the 18 January 2027 deadline, while Fed Vice Chair for Supervision Michelle Bowman said the Fed's deadline will be hard to meet.

## Why it matters

The OCC has been granting national trust charters to firms that want to issue stablecoins. I wrote about one last week: [Payoneer's PAYO Digital Bank](/blog/payoneer-occ-stablecoin-trust-bank), an uninsured national trust bank built to issue PAYO-USD and hold its reserves. That is exactly the kind of entity Hill is describing. If one of these fails, the FDIC may have to run the process without clear rules, without a funding source, and with its main pot of money, the DIF, arguably off limits.

Who loses if this stays vague? Holders first, because uncertainty means delay, and a stablecoin you can't redeem for weeks is not a dollar. Insured banks second, if a resolution cost ever leaks into the DIF they pay premiums into. Fintechs in the middle, because customers see their logo, not the issuer's charter.

## How a stablecoin failure actually works

Start with what the law requires while the issuer is healthy. Per Latham & Watkins' summary of the enacted Act, issuers must hold reserves of at least one-to-one in a short list of assets (cash, deposits at regulated banks, short-term Treasuries, Treasury-backed reverse repos, money market funds). They must publish reserve composition monthly, have those reports examined by a registered public accounting firm, and have the CEO and CFO certify them. Reserves must be segregated, not commingled, and cannot be re-pledged except for Treasury bills used in short-term repo to meet redemptions. Redemption policies and fees must be disclosed.

The FDIC's own proposed rules for the issuers it supervises go further: identifiable one-to-one reserves in highly liquid assets, and activities limited to issuance, redemption, reserve management and defined custody. Hill's testimony also restates a point people still get wrong: deposits held as reserves are not insured by the FDIC on a pass-through basis to coin holders. Your stablecoin is not an insured deposit, even if the reserves sit in an insured bank.

Then the failure. Latham's summary says holders get priority over all other claims against the issuer in insolvency, with expedited court review and distribution of reserves. Morgan Lewis, analysing a June 2025 Senate draft, described the mechanics: reserves are kept outside the bankruptcy estate, and if they fall short, holders get a super-priority claim ranked ahead even of the administrative costs of the bankruptcy itself. Morgan Lewis worried that this could make some cases hard to run at all.

Not everyone thinks the priority holds up. Adam Levitin argued on the Credit Slips bankruptcy blog that holders would in practice rank fifth, behind repo and margin lenders, debtor-in-possession lenders, the professionals paid through their carve-out, and setoff claims by banks and brokers, and that payouts could take months with a haircut. That is one scholar's reading, not a court ruling, but it shows the priority is untested.

So there are really two regimes: bankruptcy court for nonbank issuers and bank subsidiaries, and an FDIC process for uninsured national banks that, by the FDIC chairman's own account, isn't fully designed yet.

## My take

I think Hill is right, and I'd rather regulators say this now than discover it during a run. The design choice I keep coming back to is the funding gap. A resolution costs money on day one: staff, systems, legal work, keeping redemptions flowing. Bankruptcy has a known way to pay for that. An FDIC resolution of an uninsured trust bank, without the DIF, has no obvious one. Someone has to fill that gap, and the honest options are an industry-funded pool, a charge on the reserves, or the issuer's own capital.

I've spent years building systems where the failure path matters more than the happy path. On the agent platform I work on, the hard engineering is not answering a call; it's deciding what happens when a tool call times out and you don't know if it ran. I wrote up the pattern in my [research on safe retries after ambiguous timeouts](/research/safe-retry-ambiguous-tool-timeout). Stablecoin redemption during an issuer failure has the same shape: a request is in flight, the counterparty goes dark, and you need rules for whether it counts. "Priority over all other claims" is a promise about the end state. It says little about the weeks in between, which is where users get hurt.

I also doubt users can tell these regimes apart. Two dollar stablecoins with identical marketing could fail in completely different ways.

## What to do about it

**For builders and fintechs integrating stablecoins:**

- Record the legal issuer and its charter type for every coin you support: nonbank, subsidiary of an insured bank, or uninsured national bank. That determines which failure process applies.
- Read the redemption policy, not the landing page. Who can redeem directly, minimums, fees, cut-off times and any right to suspend.
- Pull the monthly reserve reports and check that they are examined by a registered public accounting firm and match outstanding supply.
- Write the contingency plan before you need it: how you freeze inflows, what you tell users, whether you hold a second coin or fiat buffer, and how you reconcile in-flight redemptions.
- Never describe customer balances as insured. The FDIC has said plainly they are not on a pass-through basis.

**For teams and companies holding treasury in stablecoins:** set concentration limits per issuer, the same way you would per bank.

**For everyday users:** treat a stablecoin as a claim on a company's reserves. It is not a bank account, and recovery in a failure could be slow.

## What to watch next

- Whether the FDIC publishes the resolution rulemaking Hill mentioned, and how it proposes to fund resolutions without the DIF.
- Whether Congress takes up technical amendments to section 11(g) before or after the 18 January 2027 deadline.
- The FDIC's final prudential standards rule, which Hill said should arrive before the Act takes effect.
- The first failure or wind-down of a licensed issuer. Until a court or the FDIC actually distributes reserves, the priority rules are theory.
