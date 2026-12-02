---
title: "iOS 27.3 Beta Cuts Siri AI to 20 Daily Requests per Device"
description: "A beta breakdown says Siri AI drops from 320 to 20 daily requests per device in iOS 27.3, with iCloud+ adding a shared pool. What it means for users and developers."
category: big-tech
tags:
  - "apple"
  - "siri"
  - "icloud"
  - "usage limits"
  - "private cloud compute"
createdAt: 2026-12-02T12:33:00.000Z
updatedAt: 2026-12-02T12:33:00.000Z
tldr: "A researcher's breakdown of the iOS 27.3 beta, reported by Macworld and AppleInsider, puts Siri AI at 20 advanced requests per device per day, down from 320 in iOS 27.2. Apple confirms limits and iCloud+ multipliers but has published no counts."
keyTakeaways:
  - "Per a breakdown by the researcher pdfu, Siri AI's per-device daily limit falls from 320 requests in iOS 27.2 to 20 in the iOS 27.3 beta, a cut of roughly 94%. Apple has not confirmed these numbers."
  - "Apple's support page confirms per-device limits per feature category and iCloud+ multipliers from up to 2x (200GB) to up to 20x (12TB), shared across a plan's devices and Family members."
  - "Free and 50GB users get only the standard device limit; once it runs out, advanced requests pause and basic Siri keeps working until the daily reset."
  - "Third-party apps that call Apple Foundation Models on Private Cloud Compute fall under the same limits, so developers need a fallback path."
  - "Treat every number here as beta data that can change before iOS 27.3 ships."
sources:
  - title: "Learn about iCloud+ with Apple Intelligence and Siri AI"
    url: "https://support.apple.com/en-us/127901"
    publisher: "Apple Support"
  - title: "Siri AI's exact usage limits in iOS 27.3 revealed: Get ready to start paying"
    url: "https://www.macworld.com/article/3302811/siri-ais-exact-usage-limits-in-ios-27-3-revealed-get-ready-to-start-paying.html"
    publisher: "Macworld"
  - title: "Siri AI limits are getting cut way back, even with an iCloud+ subscription"
    url: "https://appleinsider.com/articles/26/12/01/siri-ai-limits-are-severely-cut-for-iphone-users-without-icloud"
    publisher: "AppleInsider"
  - title: "iOS 27.3 Beta Adds Daily Siri AI Limits and iCloud+ Upgrades"
    url: "https://macrumors.com/2026/11/16/apple-icloud-paid-siri-ai-upgrade"
    publisher: "MacRumors"
  - title: "iOS 27.3 adds Siri AI usage limits, here's what counts toward your limit"
    url: "https://9to5mac.com/2026/11/18/ios-27-3-adds-siri-ai-usage-limits-heres-what-counts-toward-your-limit/"
    publisher: "9to5Mac"
  - title: "Apple Could Massively Cut Siri AI Daily Limits in iOS 27.3"
    url: "https://www.androidheadlines.com/2026/12/apple-could-massively-cut-siri-ai-daily-limits-in-ios-27-3.html"
    publisher: "Android Headlines"
---

The iOS 27.3 beta appears to cut Siri AI's free daily allowance from 320 advanced requests per device to 20, according to a breakdown by a software researcher that Macworld and AppleInsider reported on 1 December. Apple has confirmed that limits and paid iCloud+ multipliers are coming, but it has not published a single request count. Even so, the direction is clear: Apple's assistant, sold as private and on-device first, now runs on a metered budget, because the hard requests still need Apple's servers.

## What happened

Two layers of information are worth keeping apart here.

**What Apple has stated.** A support document dated 16 November says Siri AI and Apple Intelligence features are free from the 2027 software releases, subject to "a generous daily usage limit." Each device gets its own limit per feature category. Limits reset daily around local midnight and don't roll over. Once you hit the limit, everyday Siri requests keep working and advanced requests pause until the reset or until you upgrade. Paid iCloud+ plans raise the limit: up to 2x on 200GB, 5x on 2TB, 10x on 6TB and 20x on 12TB. Free and 50GB plans get only the standard device limit. The extra capacity is shared by every device on the Apple Account and by Family Sharing members, first come, first served. Apple's limited categories include image tools (Clean Up, Extend, Spatial Reframing and Image Playground), the cloud models in Shortcuts, and third-party apps that use Apple Foundation Models on Private Cloud Compute (PCC), Apple's server-side inference system. MacRumors covered the beta launch of these limits on the same day.

**What beta testing suggests.** On 1 December, Macworld and AppleInsider reported a breakdown posted on X by the researcher pdfu. In iOS 27.2, Siri AI allowed up to 320 queries per device per day. In the iOS 27.3 beta, that standard limit is 20. Macworld describes it as a drop of 94%, and AppleInsider puts it at 93% for some users (the exact figure is 93.75%). Macworld also reports a separate allowance of 10 per device for Image Playground and generative Photos edits. Its worked example: three devices on a 2TB plan had 960 daily Siri AI requests under 27.2 and would have 140 under 27.3, an 85% fall. Android Headlines, citing the same breakdown, reports that users drop to basic Siri when the allowance is gone.

Every one of those numbers traces back to one person's analysis of beta software. Apple hasn't confirmed them, and its own page talks only in multipliers.

## Why it matters

Siri AI went into beta on iOS 27.2 with no paid tier. The 27.3 change, if it ships as tested, turns iCloud+ from a storage product into the way you buy assistant capacity. A free user with one iPhone goes from a limit few people would hit to 20 advanced requests a day, which a heavy user could burn through before lunch.

Defining "advanced" matters a lot. 9to5Mac reported pdfu's leaked classification rules: a request counts if it uses data across apps or from the screen, packs two asks into one sentence, summarises a photo or attachment, bulk-edits your data, builds an automation, or creates new content. That covers most of what makes Siri AI worth having. Timers and calls stay unlimited.

The shared pool also changes family dynamics. On the bigger plans, the extra requests sit in one bucket that any device or family member can drain first.

## How metered on-device AI works

Apple's pitch has been that most Apple Intelligence runs on the device, and the hard cases go to PCC. On-device work costs Apple nothing per request: your battery pays. PCC requests run on Apple's servers, and each one has a real cost in chips, power and capacity.

A daily cap with per-device units and a paid multiplier is the standard tool for managing that cost. Macworld reports that each PCC request costs one unit regardless of server load, and multi-step queries cost more. A per-device limit keeps free usage predictable. Pushing the extra capacity into a shared, paid pool turns heavy users into paying ones without raising iCloud+ prices.

This is the same shape OpenAI just adopted. As I wrote about [ChatGPT's shared usage meter](/blog/chatgpt-shared-usage-meter-chat-work), a flat subscription now behaves like a compute budget whose size you mostly learn by running out.

## My take

I think the cut itself is a pricing story, and the on-device framing never changed the underlying economics. If the features people value most need a server, someone pays per request. On the voice and chat agents I run, cost per conversation decides what we can offer for free, and Apple is making the same call at a much larger scale.

What I'm not convinced by is how it's being done. Apple publishes multipliers of an unpublished number. "Up to 20x" of an unknown base can't help you choose a plan. The real figures came from a researcher reading beta behaviour. Telling users "generous" and then shipping 20 per device, if that holds, is a trust problem.

I'd also bet the 20 isn't final. Moving from 320 to 20 inside one beta cycle looks like Apple testing where the paywall bites, and Apple's own page says limits can change. But I wouldn't plan around it going back to 320.

Credit where it's due: keeping basic Siri unlimited and failing gracefully to it is the right fallback. Plenty of AI products just stop.

## What to do about it

**For developers building on App Intents and Apple Foundation Models:** assume the PCC path can be refused on any given call. Apple lists third-party PCC use under the limits, so design an on-device fallback, a cheaper flow, or a clear "try again later" state. Don't count on a user's iCloud tier. Make each request do more, because several small calls burn several units. If your App Intents feature only works through an advanced Siri request, test what happens once the user's 20 are gone.

**For teams:** if staff use Siri AI or Shortcuts cloud models for work, budget per device, not per person. Ten per-device allowances may matter more than one big shared pool.

**For everyday users:** watch your own usage for a week once 27.3 ships before paying for anything. If you already pay for 200GB, you get the smallest boost. If you're on free or 50GB and rarely use advanced requests, the free 20 may be enough. Remember the shared pool is first come, first served across your family. Increased access isn't offered in Brazil, the EU, the UK or South Korea, per Apple.

## What to watch next

- **The final iOS 27.3 numbers.** If the release keeps 20 per device, the beta finding stands. If it changes, the 94% headline does too.
- **Whether Apple publishes real counts** rather than multipliers. That would make the plans comparable.
- **Developer documentation** on how PCC limits surface to third-party apps: error codes, quota signals or a way to check remaining allowance.
- **Whether paid publisher grounding** (Apple's [news deals for Siri AI](/blog/apple-siri-news-publisher-deals)) adds pressure to charge more for each advanced answer.
