---
title: "DOJ Alleges $510M Nvidia GPU Diversion to China: Neocloud Due Diligence"
description: "A DOJ superseding indictment alleges intermediaries diverted $510M in Nvidia servers to China via Megaspeed, exposing AI cloud supply-chain blind spots."
category: startups
tags:
  - "nvidia"
  - "export controls"
  - "ai infrastructure"
  - "neoclouds"
  - "compliance"
createdAt: 2026-12-10T13:30:00.000Z
updatedAt: 2026-12-10T13:30:00.000Z
tldr: "Federal prosecutors in New York unsealed a superseding indictment alleging three intermediaries diverted at least $510M of $2.5B in Nvidia-equipped servers to China after Megaspeed hit a compliance hold. Neither Nvidia nor Megaspeed is charged, and Megaspeed denies wrongdoing."
keyTakeaways:
  - "A superseding indictment unsealed in New York on 8 December 2026 added Shuwei 'Sam' Shao to an existing export-control case against Yih-Shyan 'Wally' Liaw and Ruei-Tsang 'Steven' Chang; the allegations have not been proven in court."
  - "Prosecutors allege the scheme routed orders for Nvidia B200, H200 and B300 servers through third-country intermediaries and false end-user declarations after a U.S. server manufacturer placed Singapore-based Megaspeed on a compliance hold in February 2025."
  - "The original and superseding indictments describe roughly $2.5 billion in server orders between 2024 and 2025, with at least $510 million in U.S.-assembled systems allegedly diverted to China between late April and mid-May 2025 alone."
  - "No one at Nvidia or Megaspeed is charged in the indictment; Megaspeed categorically denies wrongdoing, and Nvidia says it is cooperating with U.S. law enforcement."
  - "Congressional testimony revealed Nvidia does not automatically notify OEM partners when it puts a customer on its no-sell list—a governance gap that creates sudden counterparty risk for startups renting GPUs from emerging neoclouds."
sources:
  - title: "DOJ indictment details $510M Nvidia server diversion to China"
    url: "https://www.techtarget.com/news/doj-indictment-details-510m-nvidia-server-diversion-to-china/876779/"
    publisher: "TechTarget"
  - title: "US charges 3 men with diverting Nvidia GPUs to sell to Megaspeed"
    url: "https://techcrunch.com/2026/12/08/us-charges-three-men-with-diverting-nvidia-gpus-to-sell-to-megaspeed/"
    publisher: "TechCrunch"
  - title: "Nvidia says it cut off Megaspeed in 2025, but Bloomberg found later imports"
    url: "https://thenextweb.com/news/nvidia-megaspeed-ban-gb300-imports-bloomberg"
    publisher: "The Next Web"
---

Federal prosecutors in New York unsealed a superseding indictment on 8 December 2026 charging three intermediaries with conspiring to divert Nvidia-equipped AI servers to China—including at least $510 million in US-assembled systems allegedly rerouted in a single three-week window after Singapore cloud operator Megaspeed failed a manufacturer compliance check. Neither Nvidia nor Megaspeed is charged in the indictment, and Megaspeed categorically denies wrongdoing. For startup founders and CTOs signing multi-year GPU reservations with emerging cloud operators, the filing is a sharp reminder that supply-chain compliance is now an uptime and counterparty risk.

## What happened

According to TechTarget and TechCrunch, federal prosecutors in the Southern District of New York unsealed a superseding indictment on 8 December 2026 adding Chinese electronics executive Shuwei "Sam" Shao to a March case against US citizen Yih-Shyan "Wally" Liaw and Taiwan citizen Ruei-Tsang "Steven" Chang. Reuters identified the unnamed US server manufacturer in the filing as Super Micro Computer and reported Liaw was a co-founder of the company. All three face charges of conspiracy to violate the Export Control Reform Act, conspiracy to smuggle goods and conspiracy to defraud the United States. The charges are allegations and have not been proven in court; a broker named in the case, Ting-Wei "Willy" Sun, previously pleaded guilty.

Prosecutors allege that after Super Micro placed Megaspeed on a compliance hold around February 2025 and declined to onboard it, Shao and Liaw arranged orders through third-country intermediaries—including a Japanese company and a Southeast Asian intermediary called Company-1—using purchase orders that falsely listed Company-1 as the end user. According to the indictments, Company-1 bought roughly $2.5 billion of server hardware containing Nvidia B200 and H200 GPUs between 2024 and 2025, and at least $510 million of US-assembled servers were allegedly diverted to China between late April and mid-May 2025 after being shipped through Taiwan and repackaged into unmarked boxes. Prosecutors also allege participants staged thousands of nonfunctional server replicas in warehouses and used a hair dryer to move serial-number stickers during a Commerce Department inspection.

The filing also highlights gaps between chipmakers and server builders. In sworn 2 December testimony before House committee leaders cited by TechTarget, Nvidia general counsel Tim Teter said Nvidia's initial onboarding due diligence did not flag Megaspeed's ownership structure or lack of revenue, and acknowledged Nvidia does not automatically notify original equipment manufacturers (OEMs) when it adds a buyer to its internal no-sell list. Teter told lawmakers Nvidia added Megaspeed to its no-sell list in October 2025 after being denied access to Malaysian facilities, while the indictment and a 17 November Justice and Commerce statement said Nvidia put Megaspeed on a no-sell list in June 2025. Separately, The Next Web summarized Bloomberg reporting citing Malaysian trade records showing Megaspeed imported at least 17,544 Nvidia GB300 chips worth roughly $787 million in November 2025; Nvidia told The Wall Street Journal that Commerce permitted parts and replacement shipments after June 2025.

The indictment does not charge anyone at Nvidia or Megaspeed. Megaspeed has categorically denied the diversion allegations, saying its operations comply with US export controls and that a Singapore investigation closed with no adverse action. Nvidia said it follows US sanctions and prohibited-end-user lists, stating: "We are cooperating with the U.S. government and law enforcement to aid its work on this matter." On 23 November, the US added Megaspeed and Alibaba's Singapore subsidiary Apex Enterprise Solutions to its restricted list; Alibaba disputed the designation, stating Apex had not diverted chips in violation of US rules. One unnamed Chinese conglomerate referenced in the indictment also challenged its June 2026 military-company designation in federal court.

## Why it matters

Export-control enforcement is moving from abstract geopolitics into concrete vendor risk for AI companies. When a cloud or colocation operator lands on a US restricted list—as Megaspeed did on 23 November, after which Bloomberg reported its largest landlord dropped it as a tenant—its replacement-parts pipeline, financing and hardware support freeze almost overnight.

The broader market context amplifies that exposure. Earlier this week, Bloomberg Intelligence cut its 2027–2030 capital expenditure forecast for AI neoclouds by 40% over financing and permitting pressures. When startups chase the cheapest H200 or Blackwell hourly rates from newer regional GPU brokers, they often have zero visibility into how those servers were procured, whether the operator's upstream OEM compliance is clean, or whether a sudden Commerce Department action could disrupt cluster availability mid-training run.

## How AI server supply-chain compliance breaks down

Unlike cloud SaaS subscriptions, high-end AI clusters move through a fragmented physical chain:

1. **Chipmaker to OEM:** Nvidia sells GPUs and reference designs to server manufacturers (OEMs) such as Super Micro, Dell and HPE, who assemble full liquid- or air-cooled racks.
2. **OEM to distributor or broker:** Orders frequently pass through regional resellers, leasing entities and third-country logistics hubs before landing in a colocation facility.
3. **Paper end-user attestations:** As analyst Jack Gold told TechTarget, once hardware leaves the initial point of sale, vendors rely heavily on customer-submitted paperwork rather than hardware telemetry. If a chipmaker places a company on an internal no-sell list without automatically sharing that status with every OEM partner—as Teter acknowledged in congressional testimony—an intermediary can route fresh orders through another link in the chain.

Closing that gap is why both lawmakers and major cloud vendors (including Microsoft's Brad Smith earlier this week) are pushing for stricter cloud know-your-customer (KYC) rules and verifiable post-shipment audits.

## My take

Setting aside the political drama around Nvidia's leadership, the engineering and governance failure described in Teter's testimony is surprisingly ordinary: two halves of the same supply chain did not share a blocklist. If a chip vendor puts a buyer on a no-sell list but does not automatically propagate that status to the OEMs shipping its GPUs, compliance exists on paper only.

For AI founders and CTOs, the practical risk is not that your startup is smuggling chips; it is accidentally anchoring your production training or inference stack on a cut-rate GPU reseller that cannot survive a compliance audit. We saw how fragile single-vendor dependencies are when AI startups got hit by sudden API repricing last week, and physical GPU clusters are even harder to migrate on short notice if a provider loses maintenance parts, landlord leases or payment rails.

My rule of thumb for infrastructure procurement is straightforward: whenever a regional GPU provider quotes 40% below established hyperscalers or audited neoclouds with vague answers about cluster provenance, ownership or support contracts, treat the discount as unpriced counterparty risk. Keep your training checkpoints and inference containers portable so losing one GPU vendor is an afternoon failover rather than an existential outage.

## What to do about it

**For founders, CTOs and infrastructure leads:**

- Run basic counterparty due diligence before signing multi-month GPU reservations with smaller neoclouds or brokers: verify legal ownership, data-center colocation partners, direct OEM support agreements and US Bureau of Industry and Security (BIS) screening status.
- Avoid putting non-refundable deposits or single-region production workloads on unverified regional GPU resellers; split inference capacity across at least two independent providers and keep model weights and container images synced in neutral object storage.
- Document where your training and inference clusters physically run—enterprise US and EU customers increasingly ask for compute-provenance and export-compliance attestations during security reviews.

If you are evaluating AI cloud architecture, multi-vendor failover or infrastructure contracts for a growing product team, that is part of the engineering leadership work I do as a [fractional CTO](/hire/fractional-cto).

**For enterprise procurement and legal teams:**

- Add explicit export-control warranty and termination-for-compliance-event clauses to third-party GPU compute agreements, alongside data-evacuation timelines if a hosting partner faces sanctions or facility disruption.

## What to watch next

- **Trial and further indictments in SDNY:** The superseding indictment expanded a March case by adding a third defendant and detailing $510 million in alleged diversions; watch whether prosecutors bring additional charges against brokers or logistics firms.
- **US cloud KYC and NDAA export-control provisions:** Lawmakers are debating tougher chip-export restrictions in the annual defense bill, and Microsoft publicly backed federal cloud KYC mandates this week; watch what verification duties become mandatory for GPU cloud operators in 2027.
- **Automated OEM no-sell propagation:** After congressional questioning exposed that Nvidia does not automatically share no-sell lists with OEM partners, watch whether chipmakers and server vendors adopt shared real-time compliance feeds.
