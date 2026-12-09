---
title: "Ceres Raises $65M for Optical AI Chips: Light Math Won't Cut Bills Yet"
description: "Silicon photonics startup Ceres raised $65M for a 256x256 photonic inference chip claiming 100x efficiency, with production set for late 2028."
category: hardware
tags:
  - "ceres"
  - "silicon photonics"
  - "ai inference"
  - "ai hardware"
  - "data center power"
createdAt: 2026-12-09T08:30:00.000Z
updatedAt: 2026-12-09T08:30:00.000Z
tldr: "Berkeley startup Ceres (formerly Opticore) emerged with $65M led by Maverick Silicon, Sequoia and Micron to build CMOS-manufacturable optical AI inference chips claiming 100x energy efficiency. Live LLM demos arrive in March 2027, with volume silicon not due until late 2028."
keyTakeaways:
  - "Ceres announced $65 million on 8 December 2026 led by Maverick Silicon, with participation from Sequoia Capital, Micron Technology and existing seed backers."
  - "The company built a 256x256 photonic matrix processor manufactured on standard CMOS lines, claiming up to 100x greater energy efficiency than conventional electronic accelerators."
  - "Instead of placing bulky optical modulators in every cell (O(N^2)), Ceres encodes inputs and weights in the time domain with 2N modulators and accumulates 1,000 MAC operations per analog-to-digital conversion at roughly 20 MHz."
  - "Ceres plans a live LLM demo at OFC in March 2027, partner evaluations in early 2028 and volume production in late 2028—leaving a two-year gap before production workloads can use it."
  - "Optical chips target data center power walls, not this quarter's API invoice; teams cutting inference costs today still win through routing, caching and smaller models."
sources:
  - title: "Ceres Emerges from Stealth with $65 Million to Break the Power Consumption and Performance Bottleneck in AI Data Centers"
    url: "https://www.prnewswire.com/news-releases/ceres-emerges-from-stealth-with-65-million-to-break-the-power-consumption-and-performance-bottleneck-in-ai-data-centers-302960099.html"
    publisher: "PR Newswire (Ceres)"
  - title: "Silicon photonics startup Ceres raises $65M to accelerate AI inference at light speed"
    url: "https://siliconangle.com/2026/12/08/silicon-photonics-startup-ceres-wants-to-accelerate-ai-inference-to-light-speed-after-raising-65m-in-funding/"
    publisher: "SiliconANGLE"
---

Berkeley semiconductor startup Ceres (formerly Opticore) emerged from stealth on 8 December 2026 with $65 million to build silicon photonic AI inference chips that compute matrix math with light instead of electricity. The round was led by Maverick Silicon with Sequoia Capital and Micron Technology joining in, backing a 256x256 optical processor that Ceres claims can cut inference energy use by up to 100x on standard chip fabrication lines. The physics pitch is serious, and the timeline is just as clear: live demos arrive in March 2027, partner evaluations in early 2028 and volume silicon in late 2028, which means optical compute will not save your AI cloud bill anytime soon.

## What happened

Ceres Compute Inc., founded by University of California at Berkeley professors and rooted in MIT photonics research, announced its $65 million round alongside a rebrand from Opticore on 8 December 2026. Maverick Silicon led the financing, joined by Sequoia Capital, Micron Technology (and Micron Ventures), J&M Copper Beech and returning seed investors Ösel, Origin Ventures, Integrated Capital and Jetha Global.

The capital is earmarked to expand the engineering team and move Ceres's silicon photonic inference processors from research prototypes toward commercial chips. Co-founder and CEO Dr. Zaijun Chen said electronic compute has hit a hard physical ceiling as data centers run into grid power caps and land limits. According to Ceres, its architecture fits directly into existing complementary metal-oxide-semiconductor (CMOS) fabrication lines rather than requiring exotic foundries.

Ceres says it has built a 256x256 photonic matrix processor—which it describes as the largest of its kind built to date—and claims up to 100x greater energy efficiency than conventional electronic accelerators. No independent benchmarks or production pricing have been published yet.

The company laid out a concrete multi-year roadmap to SiliconANGLE: a live LLM running on Ceres silicon at the Optical Fiber Communication Conference (OFC) in March 2027, partner chip evaluations in early 2028 and volume production targeted for late 2028.

## Why it matters

Inference economics are turning into a power-density problem. Training a frontier model happens in bursts, while serving billions of agent calls, coding loops and voice turns runs continuously. Moving electrons through dense copper interconnects generates resistance and heat, which dictates how many GPUs fit inside a rack and how many megawatts a data center operator has to buy from an already strained grid.

That is why optical computing keeps attracting serious semiconductor capital even after a decade of false starts. Having Maverick Silicon and Micron on the cap table matters more than a typical venture round: Micron builds the high-bandwidth memory (HBM) sitting next to every AI accelerator, and knows firsthand where electrical power budgets actually break down inside real servers.

At the same time, Ceres's schedule puts realistic bounds on the hype. Even if the March 2027 OFC demo works smoothly, teams buying inference capacity in 2027 and most of 2028 will still be paying for electronic GPUs, ASICs and neocloud clusters. New compute physics takes years to move from a conference demo to rack-scale reliability, compilers and cloud availability.

## How Ceres's time-domain photonic matrix processor works

Modern LLM inference spends most of its work on matrix multiplication: multiplying large grids of input activations against model weights and summing the results (multiply-and-accumulate, or MAC, operations). Earlier optical startups tried to do that math with light and ran into two scaling walls:

1. **Modulator bloat:** Conventional integrated photonics placed bulky optical modulators inside every single compute cell. Doubling a matrix's side length quadrupled the number of modulators ($N^2$ scaling), making large arrays physically too big and power-hungry for data center servers.
2. **Alignment and converter overhead:** Free-space optical setups using mirrors and lenses drifted out of alignment under heavy heat and vibration, while high-speed analog-to-digital converters (ADCs) burned back much of the energy saved by optical math.

Ceres tackles both limits by separating modulation from detection and computing in the time domain:

- **2N modulators instead of $N^2$:** As Chen told SiliconANGLE, Ceres encodes inputs with $N$ modulators and weights with $N$ modulators, then streams successive signals through the same hardware across an array of compact photodetectors—the same basic silicon component packed by the tens of millions into smartphone camera sensors.
- **Accumulating before converting:** Each unit cell accumulates 1,000 MAC operations inside the photodetector before reading out a single digital value. That drops the required ADC speed to roughly 20 megahertz instead of multi-gigahertz rates, slashing converter power while keeping the whole processor on a standard CMOS chip.

What remains unproven outside the lab is end-to-end system performance: how quickly weights stream out of memory, what precision (such as FP8 or INT8) the analog optical accumulation holds without degrading model accuracy, and how much compiler work is required to run real transformer workloads efficiently.

## My take

I like the architectural discipline here, and I'm still treating the "100x energy efficiency" number as a claim rather than a result. In hardware startups, chip-level matrix efficiency routinely looks dramatic on paper while system-level cost per token gets dragged back down by memory bandwidth, host-to-accelerator transfers, precision loss and software maturity.

The 1,000-MAC accumulation trick before hitting a 20 MHz ADC is genuinely smart engineering—it attacks the exact analog-to-digital tax that sank earlier photonic accelerators. Waiting until March 2027 to run a live LLM at OFC is also a healthy test: running real tokens through an attention and feed-forward pipeline forces you to deal with quantization noise, non-linear layers and memory movement, not just an isolated synthetic matrix multiply.

From building and operating production AI platforms—including cutting Assistable AI's monthly operating bill from roughly $50K to under $8K—my view hasn't changed: most software teams don't have a physics problem, they have an architecture problem. Waiting on 2028 photonics while sending every simple classification or voice turn to an oversized frontier model with uncached prompts is backwards. Hardware breakthroughs lower the floor over five years; disciplined routing, prompt caching, right-sized models and moving expensive third-party wrappers in-house cut your bill this month.

## What to do about it

**For AI application and platform teams:**

- Do not plan your 2027 cost model around optical chips. Measure your current cost per completed task (or per call minute for voice agents) on today's electronic accelerators and APIs, and optimize what you control now: model tiering, caching, concise tool schemas and batching.
- Keep your inference layer portable behind clean provider abstractions. As specialized inference silicon—whether custom ASICs today or photonic accelerators after 2028—reaches cloud providers, teams locked to one proprietary endpoint will be slowest to capture the margin gain.

If your AI infrastructure or API spend is growing faster than revenue and you want a concrete architecture review before committing to bigger contracts, that is the focus of my [AI cost reduction work](/hire/ai-cost-reduction).

**For infrastructure and semiconductor buyers:**

- Ask any photonic accelerator vendor for end-to-end rack power (including HBM, host CPUs and cooling) and output accuracy on standard quantized models, not just bare die TOPS per watt.

## What to watch next

- **March 2027 at OFC:** Ceres's live LLM demo is the first real proof point—watch which model size runs, what precision it uses, and whether latency and output quality match electronic GPU baselines.
- **Software stack and compiler disclosures:** Hardware without PyTorch, vLLM or ONNX-level compiler support stays stuck in research labs; watch when Ceres publishes its developer tooling roadmap ahead of early 2028 partner evaluations.
- **Micron and hyperscaler follow-through:** Micron's participation signals memory-ecosystem interest; watch whether major cloud operators or inference providers sign on for 2028 evaluation silicon.
