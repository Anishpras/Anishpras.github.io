---
title: "pCloud Pass Breach: What Zero-Knowledge Protects Once Vaults Are Copied"
description: "pCloud now says attackers saw emails and encrypted copies of pCloud Pass vaults. Zero-knowledge still helps, but only as far as your master password does."
category: security
tags:
  - "pcloud"
  - "password managers"
  - "zero-knowledge encryption"
  - "key derivation"
  - "data breach"
createdAt: 2026-12-03T12:30:00.000Z
updatedAt: 2026-12-03T12:30:00.000Z
tldr: "pCloud says the 27 November attack on pCloud Pass exposed readable account emails and encrypted copies of vault data. The vaults are only as safe as each user's master password now, because offline guessing skips 2FA and rate limits."
keyTakeaways:
  - "pCloud says attackers reached pCloud Pass systems on 27 November 2026 and could see readable account email addresses and fully encrypted copies of vault data."
  - "The first statement mentioned only a small number of exposed email addresses; the vault detail came in a later notice to users."
  - "An encrypted vault copy can be attacked offline, where two-factor authentication and login rate limits do not apply, so master password strength becomes the whole defence."
  - "pCloud has not published how many users were affected, how attackers got in, or its key-derivation settings."
  - "Users should change a reused master password and rotate passwords for critical accounts, starting with email and banking."
sources:
  - title: "pCloud confirms hackers accessed encrypted password vaults"
    url: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults/"
    publisher: "BleepingComputer"
  - title: "pCloud Says Hackers Accessed Encrypted Password Manager Data"
    url: "https://www.securityweek.com/pcloud-says-hackers-accessed-encrypted-password-manager-data/"
    publisher: "SecurityWeek"
  - title: "pCloud confirms password manager hack after suspicious login alerts"
    url: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
    publisher: "BleepingComputer"
  - title: "pCloud says last week's breach exposed encrypted password vaults"
    url: "https://cyberinsider.com/pcloud-pass-data-breach-encrypted-vaults/"
    publisher: "CyberInsider"
  - title: "Notice of Recent Security Incident"
    url: "https://blog.lastpass.com/posts/notice-of-recent-security-incident"
    publisher: "LastPass"
  - title: "pCloud Pass - Password manager"
    url: "https://apps.apple.com/app/id/1607974524"
    publisher: "Apple App Store"
---

pCloud now says the attackers who hit its pCloud Pass password manager on 27 November could see account email addresses in readable form and fully encrypted copies of users' vault data. The company's first statement mentioned only a small number of exposed emails. I think the vault detail changes the risk entirely: once ciphertext leaves the server, the only thing between an attacker and your passwords is how hard your master password is to guess.

## What happened

On 27 November, users on Reddit reported emails saying a new device named "pd" had connected to their pCloud Pass accounts, some of them with two-factor authentication (2FA) turned on, according to BleepingComputer. pCloud confirmed a cyberattack that day, saying it was "promptly contained" and that "a small number of pCloud Pass user email addresses were exposed and login attempts were made." It said stored passwords and notes were not compromised and that its cloud storage product was not affected.

On 30 November, SecurityWeek reported that pCloud had told users the attackers could access email addresses and "fully encrypted copies" of pCloud Pass data. CyberInsider says the follow-up email to users was dated 30 November. BleepingComputer covered the same notice on 2 December, quoting pCloud that the attackers "gained access to pCloud Pass systems" and could see each user's email address "(readable)".

According to BleepingComputer and CyberInsider, pCloud says it:

- stopped the attack within hours and fixed the vulnerability,
- signed out all active sessions,
- opened an investigation and notified the relevant authorities,
- saw delayed logins because a surge of SMS verification requests overwhelmed its systems.

pCloud says the master password is never received or stored by the company, so the copied vaults stay unreadable without it. What it has not said: how many users were affected, how the attackers got in, or whether the encrypted data was downloaded in bulk. CyberInsider notes that last point is still open.

## Why it matters

A password manager breach has two very different shapes. In the first, attackers get emails and try logins. That is a phishing and account-takeover problem, and server-side controls such as 2FA and rate limits still help. In the second, attackers walk away with the encrypted vault. pCloud's update moves this incident from the first shape toward the second.

The difference is where the guessing happens. Against a login page, every wrong master password costs the attacker a network request that the service can throttle, flag or block. Against a copied vault, the attacker guesses on their own hardware, as fast as they can pay for, and nobody sees the attempts. BleepingComputer makes this point directly: offline cracking is not subject to login rate limits or 2FA.

The users who lose are the ones with weak or reused master passwords. The users who are fine are the ones whose master password is long, random and used nowhere else. pCloud cannot tell you which group you are in, because under zero-knowledge it never sees the password.

## How zero-knowledge vault encryption works

"Zero-knowledge" in a password manager means encryption and decryption happen on your device, and the server only stores ciphertext. pCloud's App Store listing says everything you save "gets encrypted on your device, before it's uploaded" and lists 256-bit AES with PBKDF2 key strengthening.

The flow, in general terms:

1. You type a master password.
2. A key derivation function (KDF), here PBKDF2 (Password-Based Key Derivation Function 2), runs that password through a hash many thousands of times to produce an encryption key. The repetition count is the "iteration" setting.
3. That key, directly or by unwrapping another key, decrypts your vault locally.

The KDF is the attacker's main cost. Each guess means running the full derivation again, so more iterations mean fewer guesses per second. But iterations scale the cost linearly, while password length and randomness scale it exponentially. A short, common master password stays crackable at any reasonable iteration count. A long random passphrase is out of reach at almost any setting.

Two more things zero-knowledge does not protect. The first is metadata: pCloud says emails were readable, and in many designs some fields sit outside the encrypted blob. The second is the client. Whoever ships the code that does the encrypting can, in principle, change it.

LastPass in 2022 is the precedent. Its December 2022 notice said the attacker "was also able to copy a backup of customer vault data," that some fields such as website URLs were unencrypted, and that its default was 100,100 PBKDF2 iterations. It warned that a master password not following its defaults "would significantly reduce the number of attempts needed to guess it correctly." As BleepingComputer notes, researchers later linked that breach to cryptocurrency thefts from cracked weak or reused master passwords.

## My take

I'll give pCloud credit for one thing: the architecture appears to have done its job. Master passwords were not on the server, so they could not be stolen from it. That is exactly why client-side encryption is worth building.

The disclosure is where I'm not convinced. "A small number of email addresses were exposed" on day one, then "encrypted copies of vault data" three days later, is the pattern that erodes trust in a security product. I'd much rather a vendor say on day one "attackers reached the vault store; here is what that means" and walk it back if the forensics allow.

At BlockWill I work on client-side encryption, key management and conditional release for digital inheritance. The design lesson I keep coming back to is that zero-knowledge moves the security boundary from your servers to the user's secret. You should assume the ciphertext will leak one day and ask what happens then. That means choosing a memory-hard KDF or a high iteration count, refusing weak master passwords at setup rather than nudging, encrypting metadata like URLs and item names where possible, and knowing in advance which users you'd tell to rotate what.

It also means publishing your KDF parameters. I couldn't find pCloud's iteration count in anything I opened. If it's strong, saying so would calm users. If it's low, they deserve to know. This is the second password-manager incident on this blog in a week, after the [1Password GitHub account breach](/blog/1password-github-account-breach), and in both cases neither company has reported decrypted vaults; the weak point was the systems around the crypto.

## What to do about it

**For pCloud Pass users:**

- If your master password is reused anywhere, or is short or guessable, change it now. Then change the passwords stored in the vault, starting with email, banking and anything holding money or crypto. Changing a password makes the old copy in a stolen vault useless.
- Set up 2FA again with an authenticator app and save new backup codes, as CyberInsider reports pCloud advises.
- Expect phishing. pCloud says it will never ask for your master password or recovery words.

**For teams building client-side encrypted products:**

- Write down your "ciphertext leaked" runbook before you need it: which users are at risk, what you tell them, how fast.
- Publish your KDF and parameters, and raise them for existing users on next login.
- Enforce master-password strength at creation. Offline attackers ignore your rate limits.
- Inventory what is stored in plaintext next to the vault. Emails and URLs are phishing fuel.

**For everyone else:** use a long, random passphrase for whatever password manager you use, and never reuse it.

## What to watch next

- **Affected user count and entry point.** pCloud has not given either. A post-incident report would show whether this was a single bug or wider access.
- **KDF details.** Whether pCloud publishes its PBKDF2 iteration count, or raises it, will say a lot about how it rates the cracking risk.
- **Regulator filings.** pCloud says it notified authorities; any public filing could include numbers the notice left out.
- **Downstream theft.** With LastPass, cracking showed up months later as crypto theft. Reports of drained accounts tied to pCloud Pass would be the signal that weak vaults are being broken.
