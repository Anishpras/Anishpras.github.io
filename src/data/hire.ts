import { USER } from "@/data/user";
import { decodeEmail } from "@/utils/string";

/**
 * Freelance / contract offer shown on /hire, the homepage CTA, blog author
 * boxes, llms.txt and the ProfessionalService JSON-LD. Every proof point here
 * must come from src/data/user.ts or src/features/profile/data/*.
 */
export const HIRE = {
  path: "/hire",
  /** Plain-text email, shown openly so people and crawlers can reach it. */
  email: decodeEmail(USER.email),
  /** Cal.com / Calendly link for an intro call. Empty = hide the booking button. */
  bookingUrl: "https://cal.com/anishpras/15min",
  availability: "Open to freelance, contract and fractional roles",
  location: "Fully remote",
  regions: [
    "United States",
    "Canada",
    "United Kingdom",
    "European Union",
    "Australia",
  ],
  engagementTypes: [
    "Fixed-scope builds (an MVP, a feature, an integration or a migration)",
    "Monthly retainer for ongoing product engineering",
    "Fractional CTO / engineering lead, part-time",
    "Short audits: AI cost, reliability, security or performance review",
  ],
};

export type CaseStudy = {
  /** Anonymised description of the client; never the company name. */
  client: string;
  challenge: string;
  approach: string[];
  result: string[];
};

export type Service = {
  /** URL slug under /hire and anchor id on /hire. */
  id: string;
  title: string;
  /** <title>, at most 60 characters. */
  seoTitle: string;
  /** Meta description, 120-160 characters. */
  metaDescription: string;
  /** H1 on the service page, carrying the target keyword. */
  heading: string;
  /** 40-60 word direct answer at the top of the service page. */
  intro: string;
  summary: string;
  deliverables: string[];
  proof: string[];
  caseStudy: CaseStudy;
  skills: string[];
  /** Words matched against post titles, tags and descriptions for "related reading". */
  relatedKeywords: string[];
};

export const SERVICES: Service[] = [
  {
    id: "voice-ai-agents",
    title: "AI voice and chat agents",
    seoTitle: "Freelance Voice AI Agent Developer – Anish Prashun",
    metaDescription:
      "Hire a freelance voice AI agent developer for production phone, SMS, WhatsApp and web-chat agents on LiveKit, Pipecat, Twilio and Telnyx. Remote.",
    heading: "Freelance voice AI agent developer",
    intro:
      "I build production voice and chat agents: real-time phone pipelines on LiveKit, Pipecat, Twilio and Telnyx, plus SMS, WhatsApp and web chat sharing one memory. I've shipped this at the scale of tens of millions of conversations, so I design for latency, barge-in, tool-call failures and cost per call from day one.",
    summary:
      "Production voice, SMS, WhatsApp and web-chat agents: real-time voice pipelines (VAD, speech-to-text, LLM, text-to-speech), tool calling, barge-in handling, telephony and the observability you need once real callers arrive.",
    deliverables: [
      "Real-time voice pipeline: voice activity detection, speech-to-text, LLM, text-to-speech, with barge-in handling",
      "Telephony with Twilio or Telnyx: inbound and outbound calls, phone numbers, media control",
      "Tool calling into your CRM, calendar or internal APIs, with retries that are safe to repeat",
      "SMS, WhatsApp and web chat on the same agent and conversation memory",
      "Tracing and call analytics so you can see why a call failed",
    ],
    proof: [
      "Built provider-agnostic real-time voice orchestration with Telnyx/Twilio media control for an omnichannel AI agent platform reporting 126.9K installs and 40M+ AI conversations.",
      "Led engineering for a Y Combinator-backed AI telecom startup on Twilio, LiveKit, Vocode and Pipecat, scaling to 10,000+ calls a day.",
    ],
    caseStudy: {
      client: "A Y Combinator-backed AI telecom startup",
      challenge:
        "Improve outcomes and intent recognition on a high-volume AI phone platform.",
      approach: [
        "Led engineering across a Twilio, LiveKit, Vocode and Pipecat stack",
        "Scaled call processing to 10,000+ daily interactions",
        "Introduced KPI tracking for the team so improvements were measured, not guessed",
      ],
      result: [
        "Successful call outcomes up 40%",
        "Call-intent recognition up 30%",
        "Team productivity up 20% and delivery time down 30%",
      ],
    },
    skills: [
      "Voice AI",
      "LiveKit",
      "Pipecat",
      "Twilio",
      "Telnyx",
      "STT / TTS",
      "LLM tool calling",
    ],
    relatedKeywords: ["voice", "agent", "call", "siri", "chatgpt"],
  },
  {
    id: "nextjs-full-stack",
    title: "Full-stack web apps and SaaS",
    seoTitle: "Freelance Next.js & Full-Stack Developer – Anish Prashun",
    metaDescription:
      "Hire a freelance full-stack developer for Next.js, React, Node.js and TypeScript: MVPs, SaaS products, rewrites and performance work. Fully remote.",
    heading: "Freelance Next.js and full-stack developer",
    intro:
      "I build full-stack products in TypeScript, React, Next.js, Node.js and Python: MVPs, SaaS platforms and rewrites, from data model to deployment. I've led a 14-person team on a product used by 1K+ people daily and cut a Next.js bundle by 40%, so I care about speed and maintainability after handover.",
    summary:
      "MVPs, SaaS products and rewrites in TypeScript, React, Next.js, Node.js and Python, from data model to deployment, built to be fast and maintainable after handover.",
    deliverables: [
      "MVPs and SaaS products in Next.js, React, Node.js and PostgreSQL",
      "Rewrites and migrations off legacy or no-code stacks",
      "Performance work: bundle size, Core Web Vitals, rendering strategy",
      "Technical SEO for content-heavy Next.js and Astro sites",
      "Handover docs, tests and CI so your team can carry it on",
    ],
    proof: [
      "Led engineering for an AI marketing ERP supporting 1K+ daily active users, lifting conversion 25% and adoption 35% while mentoring a 14-person team.",
      "Cut JavaScript bundle size 40% and improved Core Web Vitals 130% on a Next.js consumer product.",
    ],
    caseStudy: {
      client: "A consumer web product built on Next.js",
      challenge:
        "Improve performance, mobile engagement and organic search on a Next.js product.",
      approach: [
        "Reworked the Next.js build and responsive UI to cut the JavaScript shipped to the browser",
        "Fixed Core Web Vitals issues across key templates",
        "Implemented technical SEO improvements",
      ],
      result: [
        "JavaScript bundle size down 40%",
        "Core Web Vitals improved 130% and mobile engagement up 45%",
        "Organic traffic up 70% within two months",
      ],
    },
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
    ],
    relatedKeywords: [
      "next.js",
      "react",
      "node",
      "typescript",
      "developer",
      "vercel",
      "astro",
    ],
  },
  {
    id: "mcp-server-development",
    title: "MCP servers, APIs and SDKs",
    seoTitle: "MCP Server Developer for Hire – OpenAPI to MCP & SDKs",
    metaDescription:
      "Hire an MCP server developer: turn your OpenAPI spec into an MCP server, typed TypeScript and Python SDKs and a CLI so AI agents can use your product.",
    heading: "MCP server and SDK developer",
    intro:
      "I make products usable by AI agents and developers. From one OpenAPI spec I generate Model Context Protocol (MCP) servers, typed TypeScript and Python SDKs and a CLI, kept in sync automatically. I built this for a platform with 40M+ AI conversations and maintain OpenAPI Foundry, an open-source generator for it.",
    summary:
      "Make your product usable by AI agents and developers: OpenAPI specs, typed TypeScript and Python SDKs, CLIs and Model Context Protocol (MCP) servers generated from one source of truth.",
    deliverables: [
      "A clean OpenAPI spec for your existing API",
      "MCP server exposing your product's actions to Claude, ChatGPT and other agents",
      "Typed TypeScript and Python SDKs plus a branded CLI",
      "Shared auth and consistent error and request-ID handling across every client",
      "A generation pipeline so every client stays in sync with the spec",
    ],
    proof: [
      "Built an OpenAPI-driven developer platform for an omnichannel AI agent platform that generates a typed TypeScript SDK, CLI, MCP server and Python SDK from a single spec.",
      "Author of OpenAPI Foundry, an open-source generator for SDKs, MCP servers and CLIs from one OpenAPI document.",
    ],
    caseStudy: {
      client:
        "An omnichannel AI agent platform (126.9K installs, 40M+ AI conversations)",
      challenge:
        "The platform needed developer and agent access to contacts, calls, conversations, appointments, assistants and phone numbers, through clients that stay consistent with its API.",
      approach: [
        "Defined the platform API in a single OpenAPI document",
        "Generated a typed TypeScript SDK, Python SDK, CLI and MCP server from that one spec",
        "Built integrations and automation tooling on top for contacts, calls, messages, knowledge bases and sub-accounts",
      ],
      result: [
        "One spec now drives every client, so a new endpoint reaches the SDKs, CLI and MCP server together",
        "AI agents can operate the platform directly through MCP",
      ],
    },
    skills: [
      "MCP",
      "OpenAPI",
      "SDK generation",
      "CLI tooling",
      "FastMCP",
      "TypeScript",
      "Python",
    ],
    relatedKeywords: [
      "mcp",
      "api",
      "sdk",
      "developer",
      "coding agent",
      "github",
      "cloudflare",
    ],
  },
  {
    id: "ai-security",
    title: "AI security and privacy engineering",
    seoTitle: "AI Agent Security Review & Privacy Engineering – Hire",
    metaDescription:
      "Hire an AI security engineer to review and harden AI agents and LLM features: tool-call safety, audit logging, data minimisation, encryption and key management.",
    heading: "AI agent security review and privacy engineering",
    intro:
      "I review and harden AI agents and LLM features: what tools an agent can call, what happens when a call times out and is retried, what your logs keep after redaction, and where sensitive data flows. I design client-side encryption and key management for a zero-knowledge product and publish reproducible research on agent security.",
    summary:
      "Security reviews and hardening for AI agents and LLM features: tool-call safety, retries and idempotency, audit logging, data minimisation, client-side encryption and key management.",
    deliverables: [
      "Threat model and review of your agent's tools, permissions and data flows",
      "Safe retries and idempotency for tool calls that can time out",
      "Audit logging that still works after redaction",
      "Data minimisation, client-side encryption and key management design",
      "Compliance-readiness controls (consent, PHI handling, auditability) for regulated data",
    ],
    proof: [
      "Head of Technology for a privacy-first digital-inheritance startup, designing client-side encrypted vaults, zero-knowledge workflows, key management and conditional release.",
      "Publishes reproducible research on AI agent reliability, security and privacy, each report with a DOI and open code.",
      "Implemented HIPAA and SOC 2-aligned controls (consent, PHI handling, auditability) for a conversation-intelligence product.",
    ],
    caseStudy: {
      client: "A privacy-first digital-inheritance startup",
      challenge:
        "People need to pass on financial, business and digital assets without the company ever being able to read what they store, and release must happen only when the right conditions are met.",
      approach: [
        "Designed client-side encrypted vaults so data is encrypted before it leaves the user's device",
        "Built zero-knowledge workflows and key management around it",
        "Designed beneficiary verification and custody using zero-knowledge proofs, threshold signatures and multi-party computation",
      ],
      result: [
        "A conditional-release system where assets transfer exactly as intended",
        "Privacy designed into the architecture rather than added through policy",
      ],
    },
    skills: [
      "AI agent security",
      "Privacy engineering",
      "Encryption",
      "Key management",
      "Audit logging",
    ],
    relatedKeywords: [
      "security",
      "breach",
      "privacy",
      "encrypt",
      "credential",
      "attack",
      "vault",
    ],
  },
  {
    id: "ai-cost-reduction",
    title: "AI platform cost and reliability reviews",
    seoTitle: "Reduce LLM & AI Platform Costs – Cost Review for Hire",
    metaDescription:
      "Cut AI platform and LLM costs: provider choice, architecture, caching and replacing no-code layers. One platform went from $50K to under $8K a month.",
    heading: "Reduce your AI platform and LLM costs",
    intro:
      "I find where your AI spend and failures actually come from and fix them: provider and model choice, architecture, caching, retries, and expensive no-code or vendor layers that can be brought in-house. On one platform this took operating cost from about $50K a month to under $8K, more than 84% lower.",
    summary:
      "Find out where your AI spend and failures actually come from: provider choice, architecture, caching, retries and in-house replacements for expensive no-code or vendor layers.",
    deliverables: [
      "Cost breakdown per conversation, call or task, by provider and component",
      "Architecture and provider recommendations with expected savings",
      "Migration of expensive no-code or vendor layers in-house",
      "Reliability fixes: retries, fallbacks and observability",
      "A monitoring setup so costs don't creep back",
    ],
    proof: [
      "Helped cut an omnichannel AI agent platform's operating cost from roughly $50K/month to under $8K/month (more than 84%) by moving a no-code stack in-house and optimising architecture and providers.",
    ],
    caseStudy: {
      client:
        "An omnichannel AI agent platform (126.9K installs, 40M+ AI conversations)",
      challenge:
        "Operating costs were roughly $50K a month on a stack that relied on external no-code tooling.",
      approach: [
        "Migrated the complete no-code tooling stack to an in-house platform",
        "Optimised architecture, infrastructure and AI providers",
        "Built provider-agnostic voice orchestration so providers can be swapped on cost and quality",
      ],
      result: [
        "Operating cost down from about $50K/month to under $8K/month, more than 84% savings",
        "Better product ownership, extensibility and reliability",
      ],
    },
    skills: [
      "Cost optimisation",
      "Platform engineering",
      "Observability",
      "Architecture review",
    ],
    relatedKeywords: [
      "cost",
      "pricing",
      "price",
      "gpu",
      "inference",
      "usage",
      "model",
    ],
  },
  {
    id: "fractional-cto",
    title: "Fractional CTO and engineering lead",
    seoTitle: "Fractional CTO for AI Startups – Anish Prashun",
    metaDescription:
      "Hire a fractional CTO or part-time engineering lead for your AI startup: architecture, hiring, mentoring and delivery without a full-time executive hire.",
    heading: "Fractional CTO for AI startups",
    intro:
      "I work as a part-time CTO or engineering lead for startups: making architecture calls, hiring and mentoring engineers, setting up delivery and keeping the roadmap honest. I currently lead technology part-time for a privacy-first startup and have led a 14-person engineering team, so I can step in without a full-time executive hire.",
    summary:
      "Part-time technical leadership for startups: architecture decisions, hiring and mentoring, delivery process and a steady hand on the roadmap without a full-time executive hire.",
    deliverables: [
      "Architecture and build-vs-buy decisions, written down",
      "Hiring plans, interviews and onboarding for your first engineers",
      "Delivery process with KPIs the team actually uses",
      "Mentoring and code review for your existing team",
      "Investor and due-diligence technical answers",
    ],
    proof: [
      "Head of Technology (part-time) for a privacy-first digital-inheritance startup.",
      "Led a 14-person engineering team on an AI marketing ERP; at a Y Combinator-backed startup, introduced KPI tracking that improved productivity 20% and cut delivery time 30%.",
    ],
    caseStudy: {
      client: "An AI marketing ERP used by 1K+ people daily",
      challenge:
        "Lead engineering on an AI marketing ERP while growing conversion and adoption.",
      approach: [
        "Led engineering and mentored a 14-person team",
        "Focused the roadmap on conversion and adoption",
      ],
      result: [
        "Supported 1K+ daily active users",
        "Conversion up 25% and feature adoption up 35%",
      ],
    },
    skills: [
      "Technical leadership",
      "Architecture",
      "Team mentoring",
      "Delivery",
      "Hiring",
    ],
    relatedKeywords: [
      "startup",
      "funding",
      "raises",
      "engineering",
      "team",
      "cto",
    ],
  },
];

export const servicePath = (service: Pick<Service, "id">) =>
  `${HIRE.path}/${service.id}`;
