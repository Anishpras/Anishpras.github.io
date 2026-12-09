---
title: "AMD Buys Robotec.ai to Make Simulation Its Physical AI Wedge"
description: "AMD acquired Warsaw-based Robotec.ai to pair robotics digital twins and hardware-in-the-loop testing with its Kria and Ryzen AI chips."
category: hardware
tags:
  - "amd"
  - "robotec-ai"
  - "physical ai"
  - "robotics simulation"
  - "hardware-in-the-loop"
createdAt: 2026-12-07T13:30:00.000Z
updatedAt: 2026-12-07T13:30:00.000Z
tldr: "AMD bought Warsaw-based robotics simulation firm Robotec.ai on 7 December for an undisclosed sum, three weeks after closing its $8.2 billion World Labs deal. The goal is to let teams test robot code on AMD chips in digital twins before locking in hardware."
keyTakeaways:
  - "AMD announced on 7 December 2026 that it acquired Warsaw-based Robotec.ai for an undisclosed price, three weeks after closing its $8.2 billion all-stock acquisition of World Labs."
  - "Robotec.ai builds virtual simulation software and hardware-in-the-loop tools that feed synthetic sensor streams into physical robot controllers before teams commit to silicon."
  - "AMD plans to use the platform so developers can compare how robotics code performs across Kria, Ryzen AI Embedded, and adaptive FPGA hardware."
  - "The deal gives AMD a developer-focused counter to NVIDIA's Isaac Sim, Isaac Lab, and Cosmos stack, though AMD has not announced integration with World Labs' Marble model yet."
  - "For engineering leaders building physical AI products, simulation-first hardware benchmarking helps avoid costly compute missteps early in design."
sources:
  - title: "AMD buys robot testing startup Robotec.ai to push further into physical AI"
    url: "https://siliconangle.com/2026/12/07/amd-buys-robot-testing-startup-robotec-ai-to-push-further-into-physical-ai/"
    publisher: "SiliconANGLE"
  - title: "AMD acquires robotics simulation developer Robotec.ai"
    url: "https://www.therobotreport.com/amd-acquires-robotics-simulation-developer-robotec-ai/"
    publisher: "The Robot Report"
  - title: "Advancing Physical AI with AMD and Liquid AI"
    url: "https://www.robotec.ai/case-studies/advancing-physical-ai-with-amd-and-liquid-ai"
    publisher: "Robotec.ai"
  - title: "Robotics"
    url: "https://www.amd.com/en/solutions/robotics.html"
    publisher: "AMD"
---

On 7 December 2026, Advanced Micro Devices (AMD) announced it has acquired Robotec.ai, a Warsaw-based startup that builds robotics simulation software and hardware-in-the-loop testing tools, for an undisclosed price. Coming three weeks after AMD closed its $8.2 billion all-stock acquisition of World Labs, the deal targets the earliest decision point in robotics engineering: where developers write, test and benchmark code before picking a chip. If AMD can get teams validating robots inside its own simulation stack, winning the production silicon order becomes far easier.

## What happened

According to SiliconANGLE and The Robot Report, AMD announced on 7 December 2026 that it acquired Warsaw, Poland-based Robotec.ai sp. z o.o. Financial terms and Robotec.ai's prior venture funding were not disclosed. Robotec.ai's site now states that the company is part of AMD.

Robotec.ai builds virtual simulation software for autonomous robots. Its tools support hardware-in-the-loop (HiL) testing, where engineers attach a physical controller to the simulator and feed it synthetic sensor data to see how the real hardware responds.

The two companies worked together before the deal. According to Robotec.ai's case study, it partnered with AMD and Liquid AI on a warehouse demo where a simulated Robotnik mobile manipulator inspected packages for damage and patrolled for spills and blocked exits. The stack combined Robotec.ai's RAI multi-agent framework, Liquid AI's LFM2-VL multimodal model, and Robot Operating System 2 (ROS 2) packages such as MoveIt and Nav on a mini computer powered by an AMD Ryzen AI processor. Robotec.ai reported that synthetic data fine-tuning raised inspection performance to 95%, and the demo appeared at ROSCon 2025 in Singapore. Robotec.ai had also paired its RoSi digital twin platform with AMD's Kria KR260 system-on-module (SOM).

Robotec.ai co-founder and chief executive officer (CEO) Michal Niezgoda said, "Joining AMD lets us bring our simulation stack and expertise to a far broader community of developers." Salil Raje, senior vice president and general manager of AMD's Adaptive and Embedded Computing Group, noted that dividing work across sensors, motors and central chips drives latency and power use, adding, "By bringing Robotec.ai into AMD, we can help customers explore those tradeoffs in simulation and evaluate how their software would run on different AMD hardware before they commit to a design."

## Why it matters

In robotics, chip selection starts in software long before a team signs a component order. NVIDIA built its lead in physical AI around that reality. As SiliconANGLE and The Robot Report point out, NVIDIA offers Isaac Sim for virtual simulation and synthetic data generation, Isaac Lab for robot training, and Cosmos world models for expanding training datasets. Earlier in 2026, NVIDIA noted that World Labs itself was using Isaac Sim to validate its world models—a tie unlikely to survive now that AMD owns World Labs.

AMD already sells a wide embedded catalog for robots: Ryzen AI Embedded X100 and P100 x86 processors, Kria AI SOMs, Zynq UltraScale+ adaptive systems-on-chip (SoCs) pairing Arm cores with field-programmable gate array (FPGA) fabric, Versal AI Edge Gen 2, and Spartan and Artix UltraScale+ FPGAs. In July 2026, AMD introduced its Kria AI Robotics Developer Platform around the Ryzen AI Embedded X100, targeting general availability in Q4 2026.

Breadth alone leaves developers guessing how to split perception, reasoning and motor control across chips. Owning Robotec.ai turns hardware selection into a guided software workflow.

The deal also sits next to AMD's $8.2 billion all-stock purchase of World Labs, announced in September and closed three weeks ago, bringing co-founder Fei-Fei Li to AMD as executive vice president and chief scientist reporting to CEO Lisa Su. World Labs builds spatial intelligence models like Marble, which turns imagery such as Google Street View into interactive 3D scenes—shown with a Unitree G1 humanoid in the MuJoCo physics engine. AMD has not announced plans to link Marble with Robotec.ai's tools, so any integration remains unconfirmed, though the fit between 3D world generation and controller testing is clear.

## How hardware-in-the-loop robotics simulation works

Testing physical robots on a live warehouse floor is slow, costly and hard to repeat. Pure software simulation helps by running robot code inside a digital twin built with engines like Open 3D Engine (O3DE) or MuJoCo and wired to ROS 2, but software-only runs hide memory limits, thermal throttling, inference latency and real-time motor timing.

Hardware-in-the-loop testing closes that gap in four steps:

1. **Virtual scene and physics:** The simulator models the environment, hazards and robot body, including virtual cameras and light detection and ranging (LiDAR) sensors.
2. **Synthetic sensor feeds:** Instead of pulling data from physical cameras, the simulator streams generated sensor signals into an actual compute board, such as a Ryzen AI mini computer or Kria KR260 SOM.
3. **Real on-device execution:** That board runs the real production stack—ROS 2 nodes, Open Neural Network Exchange (ONNX) Runtime models, multimodal reasoning and motion planners like MoveIt.
4. **Closed-loop feedback:** The board returns movement and manipulation commands to the simulator, which updates the scene and logs timing, power draw and failures.

Teams can compare chips against identical scenarios before paying for board revisions or production hardware.

## My take

I think this is a smarter move than its quiet announcement suggests, even sitting next to the $8.2 billion World Labs headline.

Running real-time voice and chat AI agents in production taught me that vendor benchmarks rarely match real load. When I helped cut our platform's operating bill from roughly $50K a month to under $8K, the gains came from measuring real latency, failure modes and compute overhead instead of trusting spec sheets. Robotics teams face the same math, except a wrong silicon bet costs months of board redesign and physical rework.

That is why I'd bet on developer workflow over raw specs. AMD has sold embedded x86 chips, adaptive SoCs and FPGAs for years, yet NVIDIA held early mindshare because Isaac Sim and Isaac Lab gave engineers an immediate starting line. Buying Robotec.ai gives AMD a workbench already built on ROS 2 and O3DE, backed by Robotec.ai's past work with Amazon Web Services (AWS) and Tier IV's Autoware autonomous driving stack.

Still, I'm not convinced AMD has closed the gap yet. Two risks stand out. First, Robotec.ai earned trust in open ecosystems; if AMD narrows the simulator into an AMD-only showroom too quickly, teams wanting fair cross-vendor benchmarks will stay cautious. Second, a warehouse demo reaching 95% inspection performance after synthetic fine-tuning is encouraging, but synthetic-to-real transfer is still where robotics deployments break. Simulation exposes compute bottlenecks well, yet it never replaces field testing.

## What to do about it

**For robotics and edge-AI teams:** Make hardware-in-the-loop benchmarking a gate before choosing silicon. Run your real perception, reasoning and control workloads on candidate boards—whether AMD Kria, Ryzen AI Embedded or rival chips—against repeatable hazard scenarios to measure latency and power draw.

**For founders and chief technology officers (CTOs) planning physical AI stacks:** Map your compute split early. Separate deterministic control near sensors and actuators from higher-level reasoning, and price the full bill of materials per unit. If you are making architecture or build-versus-buy calls across AI infrastructure and edge compute, that is the work I support through [fractional CTO advisory](/hire/fractional-cto).

**For current Robotec.ai and ROS 2 users:** Watch how AMD handles licensing and non-AMD hardware support across RoSi, RAI and O3DE before anchoring continuous integration (CI) pipelines to one chip vendor's simulator.

## What to watch next

- **World Labs integration.** Whether AMD connects World Labs' Marble 3D scene generation with Robotec.ai's hardware-in-the-loop tools.
- **Kria AI Robotics Developer Platform rollout.** AMD targeted fourth-quarter 2026 general availability; watch whether Robotec.ai workflows ship out of the box.
- **Open-source posture.** Whether Robotec.ai's ROS 2, O3DE and RAI tooling stays usable on rival silicon or narrows to AMD hardware.
- **NVIDIA's response.** How tightly NVIDIA bundles Isaac Sim, Isaac Lab and Cosmos with its edge chips as AMD builds a rival stack.
