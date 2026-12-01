---
title: 'India''s ED stablecoin probe: why "it''s just rails" may not hold'
description: "India's ED searched Aspora and Dodo Payments under FEMA over alleged stablecoin-routed inflows. What the allegations say and what cross-border builders must design for."
category: fintech
tags:
  - "stablecoins"
  - "india"
  - "fema"
  - "cross-border payments"
  - "regulation"
createdAt: 2026-12-01T12:33:00.000Z
updatedAt: 2026-12-01T12:33:00.000Z
tldr: "India's Enforcement Directorate searched four Bengaluru premises linked to Aspora and Dodo Payments, alleging stablecoin-routed money reached India outside authorised channels. These are allegations; no findings have been made, and Aspora disputes the legal theory."
keyTakeaways:
  - "The ED says it searched four Bengaluru premises on 26–27 November under Section 37 of FEMA, 1999, and announced the action on 30 November."
  - "The ED alleges about ₹4,000 crore reached Indian bank accounts via Aspora without an inward remittance through a bank or authorised person; Aspora calls these allegations under investigation and says it is cooperating."
  - "The ED alleges Dodo Payments was neither an Authorised Person under FEMA nor an authorised Payment Aggregator–Cross Border; no public response from Dodo was reported as of 1 December."
  - "FEMA contraventions are civil, and no adjudicating authority has ruled. The core legal question is whether a stablecoin leg changes how money legally enters India."
  - "Builders should assume the regulator looks at where value starts and lands, and design licensing, bank partners and records around that."
sources:
  - title: "Stablecoins, overseas billing and a 1999 forex rule: What the ED alleges against Aspora and Dodo Payments"
    url: "https://www.medianama.com/2026/12/223-stablecoins-overseas-billing-forex-rule-ed-aspora-dodo-payments/"
    publisher: "MediaNama"
  - title: "ED Searches Aspora, Dodo Payments Over Alleged FEMA Violations"
    url: "https://inc42.com/buzz/ed-searches-aspora-dodo-payments-over-alleged-fema-violations"
    publisher: "Inc42"
  - title: "ED Probes Rs 4,000 Crore Cross-Border Crypto Transactions, Conducts Bengaluru Searches"
    url: "https://www.outlookmoney.com/invest/ed-probes-rs-4000-crore-cross-border-crypto-transactions-conducts-bengaluru-searches"
    publisher: "Outlook Money"
  - title: "India's ED raids Bengaluru firms over alleged Rs 4,000 crore in stablecoin remittances"
    url: "https://crypto.news/india-ed-raids-aspora-dodo-payments-stablecoin-remittances/"
    publisher: "crypto.news"
  - title: "Master Direction on Regulation of Payment Aggregator (PA)"
    url: "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896"
    publisher: "Reserve Bank of India"
---

India's Enforcement Directorate (ED), the agency that enforces the country's foreign exchange law, says it searched four Bengaluru premises linked to two fintechs, Aspora and Dodo Payments. It alleges both moved money into India through stablecoin routes rather than the authorised banking channel. These are allegations at the search stage. Nothing has been adjudicated, and Aspora disputes the legal theory. For anyone building cross-border payments into India, the case raises one practical question: does putting a stablecoin in the middle change what the law sees? The ED's position is that it doesn't.

## What happened

The story broke publicly on 30 November 2026, when the ED posted a statement on X. Inc42 and crypto.news reported it the same day, and MediaNama and Outlook Money followed on 1 December. According to the ED, its Bengaluru Zonal Office searched four premises on 26 and 27 November under Section 37 of the Foreign Exchange Management Act, 1999 (FEMA).

The ED's account of Aspora, as reported by MediaNama and Outlook Money, goes like this. Customers abroad paid through Aspora's app, and Aspora entities in different countries collected the money. That money was allegedly converted into the stablecoins USDT and USDC and sold for rupees on India-based virtual digital asset (VDA) trading platforms. The rupees then landed in beneficiaries' Indian bank accounts. The ED estimates about ₹4,000 crore (₹40 billion) arrived this way without an inward remittance through a bank or an authorised person under FEMA. Crypto.news reports the ED framing this as suspected transaction volume, not losses or seized assets.

The ED's account of Dodo Payments, which is run by Sarvapanchhi Technologies Private Limited and describes itself as a merchant of record and billing platform, is different. The ED alleges the business operated through entities in Delaware and the UK that had no offices or employees, while management and banking control sat in Bengaluru. It alleges Dodo collected payments from overseas clients on behalf of Indian customers, in fiat and stablecoins, and sent the money to India. On paper, Outlook Money reports, the arrangement was recorded as purchase and resale: Indian customers billed Dodo, and Dodo billed the overseas clients. The ED says Dodo was neither an Authorised Person under FEMA nor an authorised Payment Aggregator–Cross Border (PA-CB).

Aspora told MediaNama the figures are "allegations under investigation," not findings of a violation. It said the searches are part of a civil FEMA investigation, that it is cooperating, and that it is licensed and regulated in the US, UAE, UK and EU. It disputes how FEMA is being applied, arguing that a stablecoin used at an intermediate stage does not by itself make a receipt or payment unauthorised. Inc42 quoted Aspora saying it "has extended, and will continue to extend, its full cooperation to the authorities." As of 1 December, MediaNama said it could not find a public statement from Dodo Payments, and the other reports I read carried none either.

The ED says "further investigation is under progress." No charges or adjudication orders have been reported.

## Why it matters

FEMA contraventions are civil, not criminal. If an adjudicating authority eventually finds a contravention, MediaNama notes, the penalty can reach three times the sum involved. On a figure of ₹4,000 crore, that ceiling would be enormous, which is why the legal theory matters more than the raid itself.

That theory, as MediaNama lays it out, rests on Section 3 of FEMA, which bars receiving a payment on behalf of a person outside India except through an authorised person. Its explanation covers receipts "without a corresponding inward remittance." FEMA says nothing about crypto assets. The ED therefore doesn't need a stablecoin rule. It looks at where value started (a payer abroad), where it ended (a rupee account in India), and whether an authorised bank sat in between.

This isn't a one-off. MediaNama notes the same Bengaluru office announced similar crypto-related searches in June, October and early November, and Inc42 lists earlier ED actions involving other crypto platforms. The ED is treating stablecoin legs in cross-border flows as a pattern to investigate.

## How money is supposed to enter India

The regulated path for a startup collecting foreign payments for Indian merchants runs through the Reserve Bank of India's (RBI) Master Direction on Payment Aggregators, issued on 15 September 2025. I read the current version on the RBI site. In plain terms:

- A non-bank must get RBI authorisation to act as a PA-CB, and PA-CBs split into inward and outward categories.
- Inward funds sit in an Inward Collection Account at an Authorised Dealer (AD) Category-I bank, which has to check FEMA compliance.
- A PA-CB can buy or sell foreign currency only with an authorised dealer, and no one else.
- Each transaction is capped at ₹25 lakh, and inward and outward funds can never be co-mingled or netted.
- The PA-CB must give exporters' banks the documents needed to close export entries in the RBI's export data system (EDPMS).

The directions don't mention stablecoins. Under this design, though, the bank sees every rupee arrive as foreign exchange, matched to a merchant and an export. The flows the ED describes allegedly arrived as proceeds of a domestic crypto sale, so the bank had no foreign remittance to match.

## My take

I think "it's just rails" is an engineering description, not a legal defence. I build infrastructure for a living, and I understand the instinct. A stablecoin leg is cheaper and faster than correspondent banking, and from inside the system it looks like an implementation detail, the same way a queue or a cache does. Regulators don't see the system from the inside. They see a payer abroad and a payee in India, and they ask who stood between them with a licence.

Aspora's argument deserves a fair hearing. If a licensed foreign entity takes in money and a regulated party settles it properly, it's a real legal question whether the intermediate asset changes anything, and an adjudicator could agree with Aspora. I'm not predicting the outcome. My point is narrower: if your compliance story depends on winning that argument, you've built your business on an open question.

The Dodo allegations point to a separate risk. Merchant-of-record structures are a normal way to sell software globally. When the record says purchase and resale but the ED says control and banking sit in India, the question becomes whether the paperwork matches where decisions are made. That's an audit-trail problem as much as a legal one. I've written about [what audit logs need to prove after the fact](/research/audit-logs-after-redaction), and the principle holds here: your records have to describe what actually happened, not the structure you meant to have.

This is a very different stablecoin story from [Payoneer seeking a US trust charter to issue its own token](/blog/payoneer-occ-stablecoin-trust-bank). There, the stablecoin sits inside a licence. Here, the ED alleges it sat outside one.

## What to do about it

**For builders of cross-border products touching India:** Draw the full money path, from payer to final rupee credit, and mark which licensed entity holds the funds at each hop. If no authorised dealer bank or authorised PA-CB appears where the rupees arrive, treat that as a design defect. Put any stablecoin leg outside India and before a regulated inward remittance, not after it. Capture whatever purpose and invoice data your AD bank needs at checkout, because reconstructing it later is painful.

**For founders and finance teams:** Check that offshore entities have real substance: people, decisions and bank control in the jurisdiction they claim. Get Indian FEMA counsel to review the flow, not just your foreign licences. A licence in the UK or UAE doesn't settle how money enters India.

**For users, freelancers and sellers:** If a payout reaches your Indian account through a crypto exchange sale instead of a bank's inward remittance, ask the provider how it's classified. Exporters especially should want the documents that let their bank record the receipt properly.

## What to watch next

- Whether the ED issues a show-cause notice. That's the step where specific contravention amounts would be formally alleged and answered.
- Any public statement from Dodo Payments, and any response from the India-based VDA platforms the ED says were involved.
- Whether the RBI updates the PA directions or issues guidance that addresses stablecoin legs directly, since the current text is silent.
- More ED actions in Bengaluru. Another search in this series would confirm this is a policy line, not a one-off.
