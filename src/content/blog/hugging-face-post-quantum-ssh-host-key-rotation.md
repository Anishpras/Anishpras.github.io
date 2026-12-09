---
title: "Hugging Face Rotates SSH Host Keys for Post-Quantum Security Today"
description: "Hugging Face rotated SSH host keys on hf.co, Spaces and Jobs on 9 December at 09:00 UTC to ship post-quantum SSH and drop SHA-1 RSA. What CI teams must fix."
category: developer-tools
tags:
  - "hugging face"
  - "ssh"
  - "post-quantum cryptography"
  - "ci-cd"
  - "developer-tools"
createdAt: 2026-12-09T06:00:00.000Z
updatedAt: 2026-12-09T06:00:00.000Z
tldr: "Hugging Face rotated SSH host keys across hf.co, ssh.hf.space and ssh.hf.jobs on 9 December at 09:00 UTC, deploying composite ML-DSA-44/Ed25519 keys and dropping SHA-1 RSA. Because UpdateHostKeys is unsupported, pinned CI jobs and local git remotes must update known_hosts."
keyTakeaways:
  - "On 9 December 2026 at 09:00 UTC, Hugging Face rotated SSH host keys across hf.co (Git over SSH), ssh.hf.space (Spaces) and ssh.hf.jobs (Jobs), adding composite ssh-mldsa44-ed25519 post-quantum host keys."
  - "All three endpoints also refused legacy SHA-1 RSA signatures (ssh-rsa) at cutover and dropped DSA (ssh-dss) account keys; SHA-2 RSA, Ed25519 and ECDSA keys continue working."
  - "Hybrid post-quantum key exchange (mlkem768x25519-sha256) went live on 3 December, and optional ssh-mldsa44-ed25519 user keys launched on 7 December for OpenSSH 10.6+ clients."
  - "Hugging Face servers do not support OpenSSH's UpdateHostKeys extension, so developers and CI pipelines using git@hf.co or SSH into Spaces and Jobs will hit host-key mismatch failures until known_hosts is updated."
  - "HTTPS remotes (https://huggingface.co/) and Hub access tokens are completely unaffected, and Hugging Face explicitly warns CI teams not to use ssh-keyscan to repopulate pinned host keys."
sources:
  - title: "Post-quantum SSH on the Hub"
    url: "https://huggingface.co/blog/ssh-post-quantum"
    publisher: "Hugging Face"
  - title: "Hugging Face Post-Quantum SSH Cutover"
    url: "https://postquantumwatch.com/updates/2026-12-08-huggingface-pq-ssh"
    publisher: "Post Quantum Watch"
  - title: "Hugging Face Rotates SSH Host Keys for Post-Quantum Security"
    url: "https://mapmytimes.com/articles/hugging-face-rotates-ssh-host-keys-post-quantum-cryptography-2026"
    publisher: "MapMyTimes"
---

Hugging Face rotated the SSH host keys for `hf.co`, `ssh.hf.space` and `ssh.hf.jobs` on 9 December 2026 at 09:00 UTC, adding post-quantum host keys and refusing legacy SHA-1 RSA signatures across its Hub infrastructure. If your laptops, Docker images or CI pipelines clone model weights or push datasets over `git@hf.co`, they will stop with a host-key mismatch error until you replace the pinned entries in `known_hosts`. This is the first major developer-platform SSH cutover directly accelerated by last week's cryptography disclosures, and it shows how quickly post-quantum migration turns from a policy memo into broken build jobs.

## What happened

In a technical post published on 8 December 2026, Hugging Face laid out a coordinated, week-long post-quantum cryptography (PQC) rollout across its three SSH endpoints: `hf.co` for Git over SSH, `ssh.hf.space` for Spaces and `ssh.hf.jobs` for Jobs. The cutover completed at 09:00 UTC on 9 December.

The rollout landed in three stages:

- **3 December 2026:** Hugging Face enabled hybrid post-quantum key exchange (`mlkem768x25519-sha256`), combining NIST FIPS 203 ML-KEM-768 with classical X25519, across all three endpoints to defend SSH sessions against recorded-traffic decryption.
- **7 December 2026:** Users gained the option to upload composite post-quantum account keys (`ssh-mldsa44-ed25519`), pairing NIST FIPS 204 ML-DSA-44 with Ed25519, for clients running OpenSSH 10.6 or later.
- **9 December 2026 at 09:00 UTC:** Hugging Face rotated all host keys on `hf.co`, `ssh.hf.space` and `ssh.hf.jobs` simultaneously, adding `ssh-mldsa44-ed25519` host keys alongside classical Ed25519, ECDSA and RSA keys so teams only need to update `known_hosts` once.

At the same cutover time, all three endpoints stopped accepting SHA-1 RSA signatures (`ssh-rsa`) and legacy DSA (`ssh-dss`) account keys. Hugging Face noted that RSA keys of any size keep working as long as the client signs with SHA-2 (`rsa-sha2-256` or `rsa-sha2-512`), which has been standard since OpenSSH 7.2 in 2016. Only older SSH clients or libraries hardcoded to SHA-1 signatures fail.

Crucially, Hugging Face confirmed that its servers do not support OpenSSH's `UpdateHostKeys` extension, meaning clients cannot rotate host keys automatically. Any developer or automated job connecting over SSH after 09:00 UTC hits the standard OpenSSH host-identification warning until the official new fingerprints and `known_hosts` lines are installed. Teams using HTTPS Git remotes (`https://huggingface.co/`) or Hub API access tokens are unaffected.

## Why it matters

Until this week, post-quantum cryptography felt like a distant enterprise compliance project scheduled for 2029 or 2030. Following the 5 December joint disclosure from OpenAI and Anthropic on mathematical weaknesses in parts of existing internet cryptography—and Chrome and Edge setting a 15 March 2027 cutoff for ECDSA P-256 certificate authority keys—developer infrastructure providers are moving right now.

Hugging Face sits directly in the build and deployment path of thousands of AI products. Teams pull fine-tuned weights, tokenizer configs, evaluation datasets and Space code inside Dockerfiles, GitHub Actions workflows and training jobs. When a platform rotates SSH host keys with less than 24 hours of public notice and no automatic `UpdateHostKeys` negotiation, every pipeline that pins host keys properly breaks cleanly until updated, while every pipeline that blindly runs `ssh-keyscan` or disables strict host-key checking silently degrades its own supply-chain security.

The cutover also exposes stale tooling hidden inside production stacks. Many organizations still run old container base images, legacy Git libraries or embedded SSH clients inside build runners that default to SHA-1 `ssh-rsa` or older OpenSSH releases that cannot negotiate `mlkem768x25519-sha256`.

## How hybrid post-quantum SSH works

An SSH connection relies on two distinct cryptographic steps: authenticating who you are talking to (host keys and user keys) and agreeing on a temporary session key (key exchange) to encrypt the traffic.

1. **Hybrid key exchange (`mlkem768x25519-sha256`):** Standard X25519 protects traffic against classical computers, while ML-KEM-768 (standardized in NIST FIPS 203) protects against future quantum or mathematical breaks of elliptic curves. Combining both means an attacker must break both algorithms to decrypt recorded SSH traffic later ("harvest now, decrypt later"). OpenSSH 10.0 and newer clients negotiate this automatically.
2. **Composite host and user signatures (`ssh-mldsa44-ed25519`):** Host keys prove the server is genuinely `hf.co` and not an active man-in-the-middle intercepting your Git push or model pull. A composite key requires verifying both an ML-DSA-44 (NIST FIPS 204) signature and an Ed25519 signature. Older clients below OpenSSH 10.6 safely ignore the composite `known_hosts` lines and verify the classical Ed25519 or ECDSA host keys instead.
3. **Host-key pinning (`known_hosts`):** Because SSH does not rely on a public browser certificate authority hierarchy, your machine verifies the server's public key against `~/.ssh/known_hosts`. When a server rotates keys without `UpdateHostKeys`, SSH refuses to connect by design so a real interception cannot masquerade as a routine key rollover.

## My take

I respect how cleanly Hugging Face shipped this: one coordinated cutover across Git, Spaces and Jobs, full SHA-256 fingerprints published up front, dual-pin guidance for zero-downtime CI rollovers, and a blunt warning not to use `ssh-keyscan` in automation. Too many platform teams either drag PQC upgrades out for years or quietly weaken verification to avoid support tickets.

Still, a roughly 24-hour window between a 8 December blog post and a 9 December 09:00 UTC host-key rotation is tight for teams running locked-down CI images. In production engineering, the hardest part of a cryptographic rollover is never generating the new key—it is tracking down every forgotten Dockerfile, deploy runner and cron job that quietly depends on an old pin. When we move fast on full-stack infrastructure, hardcoded SSH pins buried inside build images are almost always the last thing anyone remembers to audit until a deploy turns red.

The bigger lesson is that 2027 is going to be a year of recurring cryptographic cutovers across Git hosts, cloud registries, TLS certificates and package feeds. If updating a host key or swapping a certificate authority takes your team a week of emergency firefighting, your deployment pipeline has an operational debt problem that will keep biting you.

## What to do about it

**For developers and ML engineers:**

- Check your remotes with `git remote -v`. If you use `https://huggingface.co/` or API tokens, no action is needed.
- If you connect to `git@hf.co`, `ssh.hf.space` or `ssh.hf.jobs`, remove the old host keys (`ssh-keygen -R hf.co`, `ssh-keygen -R ssh.hf.space`, `ssh-keygen -R ssh.hf.jobs`), paste the official `known_hosts` lines from Hugging Face's announcement, and verify the SHA-256 fingerprints before reconnecting with `StrictHostKeyChecking=yes`.
- Replace any legacy DSA account keys (`ssh-dss`) with Ed25519 (`ssh-keygen -t ed25519`) or, if you are on OpenSSH 10.6+, composite `ssh-mldsa44-ed25519`.
- Run `ssh -v -S none -T git@hf.co 2>&1 | grep "kex: algorithm"` to confirm your client negotiates `mlkem768x25519-sha256`.

**For CI/CD and platform teams:**

- Update pinned `known_hosts` files in Dockerfiles, GitHub Actions and deploy scripts directly from Hugging Face's published lines rather than calling `ssh-keyscan`, which provides unauthenticated keys.
- Audit base container images for old OpenSSH clients or libraries still signing RSA keys with SHA-1 (`ssh-rsa`), and standardize on OpenSSH 10.0+ (or 10.6+ for composite signatures) across build runners.

If you're maintaining full-stack apps and CI/CD pipelines that need cleaner deploy automation and safer dependency hygiene, that's part of my [Next.js and full-stack engineering work](/hire/nextjs-full-stack).

## What to watch next

- **GitHub, GitLab and Bitbucket SSH roadmaps:** Hugging Face moved first on composite `ssh-mldsa44-ed25519` host keys; watch whether major Git hosts announce similar SSH host-key rotations in Q1 2027.
- **OpenSSH 10.6 adoption in base images:** Most Linux LTS containers and CI runners still ship older OpenSSH versions; watch how quickly Ubuntu, Debian and Alpine base images pull in composite PQC signature support.
- **SHA-1 breakage in legacy ML pipelines:** Older Python and JVM Git libraries that hardcode `ssh-rsa` SHA-1 signatures will surface failures over the next few days across automated model-sync jobs.
