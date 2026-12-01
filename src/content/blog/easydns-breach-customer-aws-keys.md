---
title: "easyDNS Breach: Stored Customer AWS Keys Were the Real Exposure"
description: "easyDNS was breached and customer AWS keys stored for its Route 53 integration were misused. Why static cloud keys held by vendors are the flaw, and what to use."
category: security
tags:
  - "easydns"
  - "aws"
  - "iam"
  - "data breach"
  - "third-party risk"
createdAt: 2026-12-01T12:32:00.000Z
updatedAt: 2026-12-01T12:32:00.000Z
tldr: "An intruder at easyDNS reached customer AWS keys stored for its easyRoute53 integration, and some were misused. Contact data and unsalted easyMail hashes leaked too. The lesson: never hand a vendor long-lived cloud keys."
keyTakeaways:
  - "easyDNS says that on the morning of 26 November it found an unauthorized login to its AWS account and reports of misuse of customer keys stored for easyRoute53."
  - "Exposed data includes contact details, limited billing data and unsalted SHA-256 easyMail password hashes; easyDNS says no card numbers, control-panel passwords, REST API keys, DDNS tokens or recovery codes were taken."
  - "Anyone who stored an AWS key with easyRoute53 should treat it as compromised: rotate it and audit the AWS account behind it."
  - "Long-lived access keys pasted into a vendor's database turn the vendor's breach into yours; cross-account IAM roles with an external ID and a narrow policy shrink that risk."
sources:
  - title: "easyDNS Data Breach"
    url: "https://easydns.com/blog/2026/11/27/easydns-data-breach/"
    publisher: "easyDNS"
  - title: "URGENT: Rotate AWS Keys Stored in easyDNS CP Immediately"
    url: "https://easydns.com/blog/2026/11/26/urgent-rotate-aws-keys-stored-in-easydns-cp-immediately/"
    publisher: "easyDNS"
  - title: "easyDNS data breach exposes customer personal info, AWS keys"
    url: "https://www.bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys/"
    publisher: "BleepingComputer"
  - title: "easyDNS Breach Exposes Customer AWS Keys and Mail Password Hashes, with Key Misuse Reported"
    url: "https://thehackernews.com/2026/11/easydns-breach-exposes-customer-aws.html"
    publisher: "The Hacker News"
  - title: "easyDNS Data Breach Impacts Customer Information"
    url: "https://www.securityweek.com/easydns-data-breach-impacts-customer-information/"
    publisher: "SecurityWeek"
  - title: "Access to AWS accounts owned by third parties"
    url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html"
    publisher: "Amazon Web Services"
---

easyDNS, the Canadian domain registrar and DNS provider, says an intruder got into its systems, copied customer data and reached AWS keys that customers had stored for its Route 53 integration. Some of those keys were then used without authorization. The contact data and weak mail password hashes are bad, but the part that should change how engineers work is simpler: a vendor was holding permanent keys to its customers' cloud accounts, so its breach became theirs.

## What happened

On 26 November 2026, easyDNS published an urgent notice telling customers who store AWS keys in its control panel for easyRoute53, its integration with Amazon Route 53, to rotate them. The notice said the company suspected more than one key was compromised and had disabled the integration while it investigated.

The fuller disclosure followed on 27 November, signed by founder and CEO Mark E. Jeftovic. It says that on the morning of 26 November easyDNS "became aware of unauthorized login to our AWS account" and received reports of unauthorized use of customers' bring-your-own-key (BYOK) credentials stored for easyRoute53. By about 5 p.m. Eastern, forensics had found the entry point and contained the attack, and the company found the breach went further than the AWS keys.

BleepingComputer and SecurityWeek report that the intrusion began on 25 November through an internal monitoring system, after which the attacker copied customer database tables and read the stored AWS keys. Jeftovic told BleepingComputer the monitoring system has been taken offline. easyDNS's own post doesn't name the entry point, so I'm treating that detail as reported rather than disclosed.

According to easyDNS, exposed data varies by customer and may include:

- Name, email, address, phone and fax numbers.
- For recurring-billing customers: last four card digits, expiry month and year, postal code, and billing name, address and phone.
- For easyMail users: the mailbox address and an unsalted SHA-256 password hash.

easyDNS says these were not exposed: card numbers (it says it never stored them), control-panel passwords and hashes, REST API keys, dynamic DNS tokens, and security questions and recovery codes. It is forcing a password reset at next control-panel login anyway. A 30 November update says easyMail now hashes passwords with SHA512-CRYPT, unique salts and 50,000 rounds, crypto payments are offline, and easyRoute53 was expected back that day.

Outlets report different counts of affected customers and keys. easyDNS's public posts give none, so I won't either.

## Why it matters

The mail hashes are a familiar problem. Unsalted SHA-256 is fast to compute, so weak passwords can be cracked offline, and easyDNS says as much. Change the password and anywhere you reused it.

The AWS keys are different in kind. The Hacker News describes how the integration worked: customers pasted an access key ID and secret access key into the control panel so easyDNS could push DNS changes into their AWS accounts. Those keys don't expire on their own. Whatever the key could do, the attacker could do, from anywhere, until the customer rotated it. If the key was scoped to Route 53, that means DNS records, which is already enough to redirect a domain or pass a certificate check. If someone used a broad admin key because it was easier, it means much more.

Neither easyDNS notice describes what was done inside any customer's AWS account. Customers have to find that out themselves.

## How third-party access to AWS should work

AWS has two broad ways for an outside service to act in your account.

**Long-term access keys.** You create an IAM (Identity and Access Management) user, generate a key pair, and hand both halves to the vendor. The vendor stores them. Anyone holding them is that user until you delete the key.

**Cross-account roles.** You create a role in your account whose trust policy names the vendor's AWS account and requires an external ID, a per-customer value the vendor generates. The vendor calls the AWS Security Token Service (STS) `AssumeRole` API and gets temporary credentials that expire after a set time. Nothing permanent about your account sits in the vendor's database except a role ARN, which is useless outside the vendor's account. AWS's own guidance is blunt: don't give a third party "access to an IAM user and its long-term credentials" in your account; use a role.

The external ID exists to stop the "confused deputy" problem, where one customer tricks a vendor into acting on another customer's role. It is not a secret. The protection comes from the trust policy, which only accepts calls from the vendor's account.

Two related patterns finish the picture. OpenID Connect (OIDC) federation lets CI systems such as GitHub Actions swap a signed identity token for short-lived AWS credentials, with no stored key. And for any of these, the permission policy should list only the actions and resources the job needs: for a DNS sync, specific `route53` actions on specific hosted zones.

## My take

I don't think the lesson here is "easyDNS was careless", although a monitoring system with management features, if the reporting is right, is a door I'd want shut. Every vendor gets breached eventually. The question is what an attacker walks away with when that happens, and here it was working keys to other companies' clouds.

Roles would not have made this harmless. easyDNS's own AWS account was logged into, and a role that trusts that account could have been assumed by someone inside it while they had access. But the damage would have been bounded by that window, visible as `AssumeRole` calls in each customer's CloudTrail logs, and closed the moment easyDNS lost the foothold. With static keys, the copied secrets keep working after the vendor cleans up, which is why every customer now has to rotate by hand.

This is the same principle I apply on the agent platform I work on: integrations that touch customer systems should hold the least durable credential that does the job. At BlockWill the whole design assumes the server can be compromised, so it should hold as little that is usable as possible. My earlier post on the [1Password GitHub account breach](/blog/1password-github-account-breach) was about who can ship code; this one is about what a vendor's database can hand an attacker. Both come down to blast radius.

I'd also give easyDNS credit for an early, plain warning to rotate keys on day one, before it had the full picture.

## What to do about it

**If you used easyRoute53:** treat the key as compromised. Create a new one, then deactivate and delete the old one in IAM. Check CloudTrail for activity by that key since 25 November, look for IAM users, roles, keys or policies you didn't create, check every region for unfamiliar resources, and watch billing. Before re-enabling the integration, cut the new key's permissions down to Route 53 on the zones it manages.

**If you use easyMail:** change your mailbox password and any other account where you reused it. Expect phishing that knows your name, address and possibly the last four digits of your card.

**For teams buying SaaS:** inventory every vendor holding a cloud access key for you. Ask each whether it supports cross-account roles with an external ID, and move to that where it does. Where it doesn't, scope the key tightly and rotate it on a schedule.

**For teams building integrations:** offer role-based setup by default, generate a unique external ID per customer, and test that `AssumeRole` fails without it. Store no customer secret you can avoid storing.

## What to watch next

- **easyDNS's post-mortem.** It has promised a fuller write-up; how the monitoring system was reachable is the key detail.
- **Whether easyRoute53 comes back with role-based access** or keeps asking for pasted keys.
- **Customer reports of AWS misuse.** Specific abuse, such as DNS changes or new compute in victim accounts, would show what the keys were used for.
- **Other DNS and hosting vendors** quietly adding role support to their AWS integrations, which would tell you the industry took the point.
