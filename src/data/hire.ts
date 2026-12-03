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

export type Service = {
  id: string;
  title: string;
  summary: string;
  proof: string[];
  skills: string[];
};

export const SERVICES: Service[] = [
  {
    id: "ai-voice-agents",
    title: "AI voice and chat agents",
    summary:
      "Production voice, SMS, WhatsApp and web-chat agents: real-time voice pipelines (VAD, speech-to-text, LLM, text-to-speech), tool calling, barge-in handling, telephony and the observability you need once real callers arrive.",
    proof: [
      "Built provider-agnostic real-time voice orchestration with Telnyx/Twilio media control at Assistable AI, a platform reporting 126.9K installs and 40M+ AI conversations.",
      "Led engineering for an AI telecom platform at Attack Capital (YC W22) on Twilio, LiveKit, Vocode and Pipecat, scaling to 10,000+ daily calls.",
    ],
    skills: [
      "Voice AI",
      "LiveKit",
      "Pipecat",
      "Twilio",
      "Telnyx",
      "STT / TTS",
      "LLM tool calling",
    ],
  },
  {
    id: "full-stack",
    title: "Full-stack web apps and SaaS",
    summary:
      "MVPs, SaaS products and rewrites in TypeScript, React, Next.js, Node.js and Python, from data model to deployment, built to be fast and maintainable after handover.",
    proof: [
      "Led engineering for an AI marketing ERP at XAMTAC supporting 1K+ daily active users, lifting conversion 25% and adoption 35% while mentoring a 14-person team.",
      "Cut JavaScript bundle size 40% and improved Core Web Vitals 130% on a Next.js product at The Volte.",
    ],
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
    ],
  },
  {
    id: "mcp-api-sdk",
    title: "MCP servers, APIs and SDKs",
    summary:
      "Make your product usable by AI agents and developers: OpenAPI specs, typed TypeScript and Python SDKs, CLIs and Model Context Protocol (MCP) servers generated from one source of truth.",
    proof: [
      "Built an OpenAPI-driven developer platform at Assistable AI that generates a typed TypeScript SDK, CLI, MCP server and Python SDK from a single spec.",
      "Author of OpenAPI Foundry, an open-source generator for SDKs, MCP servers and CLIs from one OpenAPI document.",
    ],
    skills: ["MCP", "OpenAPI", "SDK generation", "CLI tooling", "FastMCP"],
  },
  {
    id: "ai-security",
    title: "AI security and privacy engineering",
    summary:
      "Security reviews and hardening for AI agents and LLM features: tool-call safety, retries and idempotency, audit logging, data minimisation, client-side encryption and key management.",
    proof: [
      "Head of Technology at BlockWill, designing client-side encrypted vaults, zero-knowledge workflows, key management and conditional release.",
      "Publishes reproducible research on AI agent reliability, security and privacy, each report with a DOI and open code.",
      "Implemented HIPAA and SOC 2-aligned controls (consent, PHI handling, auditability) for conversation intelligence at August AI.",
    ],
    skills: [
      "AI agent security",
      "Privacy engineering",
      "Encryption",
      "Key management",
      "Audit logging",
    ],
  },
  {
    id: "ai-cost-reduction",
    title: "AI platform cost and reliability reviews",
    summary:
      "Find out where your AI spend and failures actually come from: provider choice, architecture, caching, retries and in-house replacements for expensive no-code or vendor layers.",
    proof: [
      "Helped cut Assistable AI's operating cost from roughly $50K/month to under $8K/month (more than 84%) by moving a no-code stack in-house and optimising architecture and providers.",
    ],
    skills: [
      "Cost optimisation",
      "Platform engineering",
      "Observability",
      "Architecture review",
    ],
  },
  {
    id: "fractional-cto",
    title: "Fractional CTO and engineering lead",
    summary:
      "Part-time technical leadership for startups: architecture decisions, hiring and mentoring, delivery process and a steady hand on the roadmap without a full-time executive hire.",
    proof: [
      "Head of Technology (part-time) at BlockWill.",
      "Led a 14-person engineering team at XAMTAC; at Attack Capital introduced KPI tracking that improved productivity 20% and cut delivery time 30%.",
    ],
    skills: [
      "Technical leadership",
      "Architecture",
      "Team mentoring",
      "Delivery",
    ],
  },
];
