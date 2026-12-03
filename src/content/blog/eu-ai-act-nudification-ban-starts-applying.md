---
title: "The EU's AI Nudification Ban Is Live: What Image Teams Must Do"
description: "Since 2 December 2026 the AI Act bans AI systems that make non-consensual intimate content or CSAM. Here is what it asks of image and video builders."
category: policy
tags:
  - "eu ai act"
  - "deepfakes"
  - "nudification apps"
  - "trust and safety"
  - "image generation"
createdAt: 2026-12-03T12:31:00.000Z
updatedAt: 2026-12-03T12:31:00.000Z
tldr: "The EU AI Act now bans AI systems that generate non-consensual intimate content of identifiable people or child sexual abuse material, with fines up to EUR 35M or 7% of turnover. For image and video teams, the test is whether your safeguards hold up."
keyTakeaways:
  - "From 2 December 2026, AI systems that generate non-consensual sexually explicit or intimate content, including nudification apps and CSAM, cannot be placed on the EU market, put into service or used in the EU."
  - "Providers may only ship such capable systems with adequate technical safeguards, and deployers are barred from using them for this purpose."
  - "National authorities and the AI Office enforce the ban; fines reach EUR 35 million or 7% of worldwide annual turnover."
  - "Draft Commission guidelines on how the ban applies are open for feedback until 8 January 2027."
  - "The Commission has also sent Digital Services Act information requests to Google Play, the Apple App Store, Google Search and Meta about nudification apps."
sources:
  - title: "EU ban on AI 'nudification' apps starts to apply"
    url: "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply"
    publisher: "European Commission (Shaping Europe's digital future)"
  - title: "AI Act ban on nudification apps starts applying"
    url: "https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en"
    publisher: "European Commission"
  - title: 'AI Act: EP approves simplification measures and "nudifier" app ban'
    url: "https://www.europarl.europa.eu/news/en/press-room/20260611IPR45207/ai-act-ep-approves-simplification-measures-and-nudifier-app-ban"
    publisher: "European Parliament"
  - title: "EU ban on sexualised AI deepfake apps takes effect"
    url: "https://www.euronews.com/2026/12/02/eu-ban-on-sexualised-ai-deepfake-apps-takes-effect"
    publisher: "Euronews"
  - title: "EU Lawmakers Move to Ban AI Nudifiers, but Enforcement Remains Unclear"
    url: "https://techpolicy.press/eu-lawmakers-move-to-ban-ai-nudifiers-but-enforcement-remains-unclear"
    publisher: "Tech Policy Press"
---

As of 2 December 2026, the EU AI Act bans AI systems that generate non-consensual sexually explicit or intimate content of real people, including so-called nudification apps and child sexual abuse material (CSAM). Fines reach EUR 35 million or 7% of worldwide annual turnover. If you build or host image, video or voice generation that EU users can reach, this is now a product requirement with a named enforcer, and the question regulators will ask is whether your safeguards actually work.

## What happened

The European Commission announced on 2 December that the ban "starts to apply". Systems that generate this content can no longer be placed on the EU market, put into service or used in the EU. The Commission's summary describes the target as AI that generates or manipulates realistic images, video or audio showing an identifiable person's intimate parts, or depicting them in sexually explicit activity, without consent.

The rule arrived through the "Digital Omnibus on AI", the package that also delays parts of the AI Act. The European Parliament approved it on 16 June 2026 by 423 votes to 57, with 174 abstentions. Euronews ties the push to the global outrage earlier this year over non-consensual nude images produced by Grok, the chatbot from Elon Musk's xAI.

Three other things landed with it:

- **Draft guidelines.** The Commission published draft guidelines on how the bans apply, open for stakeholder feedback until 8 January 2027. They sit alongside its existing guidelines on prohibited AI practices.
- **Platform pressure.** Under the Digital Services Act (DSA), the Commission sent requests for information to Google Play, the Apple App Store, Google Search and Meta about how available these apps are on their services and what they do to stop users, including minors, from downloading them. Euronews notes a request for information is not itself a finding that anyone broke the law.
- **A warning.** Executive Vice-President Henna Virkkunen said "Non-consensual deepfake nudes are a form of gender-based violence, mainly targeting women and girls," and that removing content after the harm is not enough.

## Why it matters

A lot of what builders associate with the AI Act is paperwork: documentation, transparency, risk assessments. This one is an outright prohibition with the largest fines, and it applies to a capability many general image models have unless someone has deliberately removed it.

The people most exposed are obvious: apps built to undress photos of real people. But the rule is written about outcomes. A general-purpose image or video product that can be prompted into producing intimate images of an identifiable person sits in scope unless it has safeguards that stop that. Tech Policy Press, covering the Parliament text, reported that regulators could scrutinise companies whose systems "predictably and repeatedly" generate such content without adequate safeguards.

The second pressure point is distribution. The Commission says app stores are often the main way people reach these apps, with search engines another route. That is why the DSA letters went to Apple, Google and Meta. If the stores tighten review, small apps lose their channel to users long before any regulator fines them.

## How the ban works: providers, deployers and enforcers

The AI Act splits responsibility by role, and this ban follows that split.

1. **Providers** are the companies that build a system and put it on the EU market. According to the Parliament and the Commission, a provider may not place a system capable of this content on the market unless it includes adequate technical safeguards against generating non-consensual intimate content or CSAM.
2. **Deployers** are those who run or use the system. They are prohibited from using it for this purpose. The Commission's summary says the prohibition applies to anyone who runs or uses these apps to do it.
3. **Consent is the line.** Tech Policy Press reports the text keeps synthetic intimate content legal when everyone depicted has consented, excludes fictional people who can't be identified, and borrows the GDPR's broad sense of "identifiable" (a face, a name, an online identifier and so on).

Enforcement is shared. National market surveillance authorities in each member state and the European AI Office enforce the bans. The Parliament says the omnibus also moves enforcement of certain systems built on general-purpose AI models into the AI Office, and the Commission runs a complaint tool for systems in the AI Office's remit. People and organisations can also complain to national authorities or go to court directly.

The weak link is readiness. In June, Tech Policy Press found only eight member states had designated a market surveillance authority, and several of those lacked national powers to act under the AI Act. I'd treat that number as dated, but it tells you enforcement will be uneven at first.

## My take

I think this is a reasonable rule and a fair one for builders, mostly because it targets an outcome everyone already agrees is abuse. One shadow rapporteur told Tech Policy Press that compliance costs will be "minimal" because most large providers already block this content. For the big labs, I believe that. For the long tail of fine-tuned open models wrapped in a web app, I don't.

The phrase that will matter is "adequate technical safeguards". It is not defined by a number, and the draft guidelines are where it gets its teeth. My bet is that regulators will judge safeguards the way I'd judge any production control: does it hold under adversarial traffic, and can you prove it did? A keyword blocklist that a user beats with a synonym will not look adequate when someone files a complaint with screenshots.

That proof part is an engineering problem. On the voice and messaging platform I work on at Assistable AI, the moderation decisions that matter are the ones you can reconstruct later: which input, which policy, which action. Here you face a tension, because the evidence is itself sensitive. You will want logs that show a refusal happened without keeping the abusive image or a victim's face around. I've written about [what audit logs need after redaction](/research/audit-logs-after-redaction), and this is exactly that problem.

I'm less convinced the ban will reach the worst actors quickly. Apps hosted outside the EU, sold through Telegram bots and side-loaded sites, don't fear a national authority that hasn't been given powers yet. The DSA pressure on app stores is probably the faster lever.

## What to do about it

**For teams building image, video or voice generation:**

- Decide whether you are a provider, a deployer or both for each EU-facing product. Fine-tuning and hosting a model under your own name likely makes you a provider.
- Put safeguards at several layers: training-data filtering, refusal behaviour, prompt checks, output classifiers, and a hard block on any sexual output involving minors. Red-team the "real person plus undress" path specifically, including uploads of a real photo.
- If you allow consensual adult content, build a consent mechanism you can show a regulator, and keep identifiable-person uploads out of that path unless consent is verified.
- Log safeguard decisions in a way you can audit without storing the harmful content.
- Read the draft guidelines and send feedback before 8 January 2027 if your edge cases aren't covered.

**For platforms and app stores:** expect DSA questions about how you find and remove these apps, and how you keep minors from installing them.

**For everyday users:** creating or using these tools on real people without consent is now prohibited in the EU, and you can report systems to national authorities or the Commission's complaint tool.

## What to watch next

- **8 January 2027.** The feedback deadline, then the final guidelines, which should say what "adequate" safeguards mean in practice.
- **Answers to the DSA requests.** Whether Apple, Google and Meta remove nudification apps or tighten store rules will show how seriously they read the letters.
- **The first enforcement action.** Which authority moves first, national or the AI Office, will show how the shared model works.
- **Member state readiness.** How many countries have authorities with real powers in 2027.
