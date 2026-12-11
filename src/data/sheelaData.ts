export type WorkflowScenarioId = "eligibility" | "benefits" | "post-discharge";

export interface TranscriptMessage {
  id: string;
  speaker: "Sheela AI" | "Member" | "Provider" | "Patient";
  role: "ai" | "human";
  text: string;
  timestamp: string;
  verifiedTag?: string;
}

export interface WorkflowScenario {
  id: WorkflowScenarioId;
  tabLabel: string;
  shortLabel: string;
  modeTag: string;
  accentHex: string;
  pulseSpeed: number;
  distortAmount: number;
  channel: string;
  duration: string;
  guardrailStatus: string;
  messages: TranscriptMessage[];
}

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: "eligibility",
    tabLabel: "1. Eligibility Check",
    shortLabel: "Voice Agent",
    modeTag: "Pre-Visit Verification",
    accentHex: "#2E6F65",
    pulseSpeed: 1.4,
    distortAmount: 0.28,
    channel: "Inbound Voice • Provider Hotline",
    duration: "00:42",
    guardrailStatus: "Deterministic Payer API Verified",
    messages: [
      {
        id: "e-1",
        speaker: "Provider",
        role: "human",
        text: "Hi, I'm calling from Oakridge Orthopedics to verify coverage for a scheduled MRI tomorrow morning.",
        timestamp: "00:04",
      },
      {
        id: "e-2",
        speaker: "Sheela AI",
        role: "ai",
        text: "I can help with that right away. I've verified member Marcus Vance (ID #QH-88412). His PPO Gold plan is active with zero prior-auth hold for outpatient diagnostic imaging.",
        timestamp: "00:14",
        verifiedTag: "EHR + Payer EDI 271 Synced",
      },
      {
        id: "e-3",
        speaker: "Sheela AI",
        role: "ai",
        text: "Copay is $45 and the reference confirmation #ELG-9042 has been pushed directly to your EHR workqueue.",
        timestamp: "00:28",
        verifiedTag: "Audit Log #88291",
      },
    ],
  },
  {
    id: "benefits",
    tabLabel: "2. Benefits & Deductible",
    shortLabel: "Benefits Check",
    modeTag: "Coverage Intelligence",
    accentHex: "#D95D39",
    pulseSpeed: 1.9,
    distortAmount: 0.36,
    channel: "Omnichannel Voice + SMS",
    duration: "00:56",
    guardrailStatus: "Plan Policy Ruleset Locked",
    messages: [
      {
        id: "b-1",
        speaker: "Member",
        role: "human",
        text: "Can you tell me how much of my individual deductible is left before my physical therapy visits?",
        timestamp: "00:05",
      },
      {
        id: "b-2",
        speaker: "Sheela AI",
        role: "ai",
        text: "Of course. For your 2026 Select Care plan, you've met $1,150 of your $1,500 individual deductible—leaving $350 remaining.",
        timestamp: "00:16",
        verifiedTag: "Real-Time Accumulator Checked",
      },
      {
        id: "b-3",
        speaker: "Sheela AI",
        role: "ai",
        text: "In-network physical therapy is covered at 80% after deductible, up to 30 visits per year. Would you like me to text a summary to your phone?",
        timestamp: "00:31",
        verifiedTag: "HIPAA Encrypted SMS Ready",
      },
    ],
  },
  {
    id: "post-discharge",
    tabLabel: "3. Post-Discharge Follow-Up",
    shortLabel: "Post-Discharge Care",
    modeTag: "Clinical Outreach",
    accentHex: "#3B8276",
    pulseSpeed: 2.35,
    distortAmount: 0.42,
    channel: "Outbound Care Check-In",
    duration: "01:18",
    guardrailStatus: "Clinical Escalation Protocol Active",
    messages: [
      {
        id: "p-1",
        speaker: "Sheela AI",
        role: "ai",
        text: "Hello Elena, this is Sheela calling from your QurHealth Care Team to check on how you're feeling two days after your discharge.",
        timestamp: "00:06",
      },
      {
        id: "p-2",
        speaker: "Patient",
        role: "human",
        text: "I'm doing okay, though I wasn't sure if I should take my new blood pressure tablet with breakfast.",
        timestamp: "00:19",
      },
      {
        id: "p-3",
        speaker: "Sheela AI",
        role: "ai",
        text: "Your discharge instructions specify taking Lisinopril 10mg once each morning with food or water. I've also flagged your pharmacist note for a nurse review just in case—would you like a callback?",
        timestamp: "00:36",
        verifiedTag: "Clinical Protocol #PD-402",
      },
    ],
  },
];

export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#hero" },
  {
    label: "Sheela Platform",
    href: "/#capabilities",
    dropdown: [
      { label: "Built for Healthcare", href: "/#capabilities" },
      { label: "Existing Knowledge Engine", href: "/#capabilities" },
      { label: "Deterministic Guardrails", href: "/#compliance" },
      { label: "Custom Workflows", href: "/#timeline" },
      { label: "Clinical & Non-Clinical Skills", href: "/#capabilities" },
      { label: "Voice & Omnichannel", href: "/#hero" },
      { label: "Multilingual", href: "/#capabilities" },
    ],
  },
  {
    label: "Solutions For",
    href: "/#capabilities",
    dropdown: [
      { label: "Health Plans & Payers", href: "/#capabilities" },
      { label: "Managed Care (MCOs)", href: "/#capabilities" },
      { label: "ACOs", href: "/#capabilities" },
      { label: "Providers", href: "/#capabilities" },
      { label: "Home Care Agencies", href: "/#capabilities" },
      { label: "Public Sector", href: "/#compliance" },
    ],
  },
  {
    label: "Workflows",
    href: "/#capabilities",
    dropdown: [
      { label: "Process & Benefits", href: "/#capabilities" },
      { label: "Operations", href: "/#timeline" },
      { label: "Clinical Support", href: "/#capabilities" },
      { label: "Patient Engagement", href: "/#capabilities" },
    ],
  },
  { label: "Events", href: "/#timeline" },
  { label: "About", href: "/#compliance" },
  { label: "News", href: "/news" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "#footer" },
];
