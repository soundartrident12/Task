export interface ExecutiveQuote {
  id: string;
  name: string;
  title: string;
  organization: string;
  quote: string;
}

export interface RolloutPhase {
  id: string;
  phase: string;
  status: "Live Now" | "Next Rollout" | "Planned";
  title: string;
  description: string;
  metric: string;
}

export interface PartnerInfo {
  id: string;
  name: string;
  role: string;
  website: string;
  description: string;
}

export const FEATURED_PRESS_RELEASE = {
  id: "qurhealth-caring-one-alterwood-sheela-launch",
  slug: "qurhealth-caring-one-alterwood-health-sheela-launch",
  date: "May 12, 2026",
  location: "Baltimore, MD",
  badge: "Live Production Launch",
  headline:
    "QurHealth and Caring One Launch 'Sheela' Agentic AI Voice Solution for Alterwood Health, Streamlining Member Eligibility Verification.",
  subtitle:
    "Live inbound call technology automates eligibility determinations; claim status and pre-authorization workflows planned next.",
  overviewParagraphs: [
    "BALTIMORE, MD — May 12, 2026 — QurHealth, an enterprise healthcare AI company, and Caring One, a global provider of healthcare customer contact solutions, today announced the live production launch of Sheela, QurHealth's deterministic agentic AI voice platform, for Alterwood Health (Alterwood Advantage).",
    "The live inbound voice deployment automates real-time member eligibility verification for calling providers—eliminating long hold queues, rigid IVR phone trees, and repetitive manual lookups while delivering sub-4-second deterministic responses grounded directly in health plan eligibility systems.",
    "Designed specifically for regulated healthcare operations, Sheela authenticates inbound callers, verifies Medicare Advantage member coverage and plan status, and logs structured audit records automatically—freeing Caring One and Alterwood Health specialists to focus on complex, high-empathy member and provider interactions.",
  ],
};

export const EXECUTIVE_QUOTES: ExecutiveQuote[] = [
  {
    id: "rottinghaus",
    name: "Dr. Dean Rottinghaus, DC",
    title: "Chief Clinical Officer",
    organization: "QurHealth",
    quote:
      "Partnering with Caring One has allowed us support their customer contact solutions and call center services and to bring a proven voice AI capability into the heart of health plan operations. Eligibility verification is one of the highest-volume, most time-sensitive interactions a plan handles. Automating it intelligently gives members and providers a better experience and gives Alterwood’s team room to focus on the calls that truly need a human touch.",
  },
  {
    id: "richardson",
    name: "Kyle Richardson",
    title: "Founder and CEO",
    organization: "Caring One",
    quote:
      "Our mission has always been to deliver exceptional contact center experiences for our clients and their customers. Bringing agentic AI voice technology to Alterwood Health in partnership with QurHealth shows how quickly contact centers are evolving—and how much better the caller experience becomes when intelligent automation and human agents work together.",
  },
  {
    id: "davis",
    name: "James Davis",
    title: "Chief Marketing and External Affairs Officer",
    organization: "Alterwood Health",
    quote:
      "Our members and provider partners expect fast, accurate answers, and this technology delivers both. The QurHealth and Caring One team moved quickly from concept to live production, and we’re already seeing meaningful improvements in call handling and satisfaction.",
  },
];

export const ROLLOUT_PHASES: RolloutPhase[] = [
  {
    id: "phase-1",
    phase: "Phase 1",
    status: "Live Now",
    title: "Inbound Provider Member Eligibility Verification",
    description:
      "Live production inbound voice agent authenticating providers and verifying Medicare Advantage member eligibility in real time without hold queues.",
    metric: "< 4 sec verification",
  },
  {
    id: "phase-2",
    phase: "Phase 2",
    status: "Next Rollout",
    title: "Automated Benefits & Deductible Inquiries",
    description:
      "Expanding Sheela's conversational workflows to answer plan benefit, copay, and out-of-pocket accumulator questions over voice and SMS.",
    metric: "In Staging",
  },
  {
    id: "phase-3",
    phase: "Phase 3",
    status: "Planned",
    title: "Real-Time Claim Status & Pre-Authorization Workflows",
    description:
      "Automated end-to-end claim adjudication status lookups and prior authorization submission tracking integrated with health plan core systems.",
    metric: "Roadmap Q3–Q4",
  },
];

export const PARTNER_ORGANIZATIONS: PartnerInfo[] = [
  {
    id: "caring-one",
    name: "About Caring One",
    role: "Global Healthcare Contact Center Operations",
    website: "https://caring-one.com",
    description:
      "Caring One is a global provider of healthcare customer contact solutions and RN/CSR call center services, combining compassionate clinical and member support teams with next-generation operational technology.",
  },
  {
    id: "alterwood-health",
    name: "About Alterwood Health",
    role: "Medicare Advantage Plan Provider",
    website: "https://alterwoodadvantage.com",
    description:
      "Alterwood Health (Alterwood Advantage) is a Medicare Advantage plan provider serving Maryland members and communities with high-touch, locally focused healthcare coverage and provider partnerships.",
  },
];
