export interface SectorItem {
  id: string;
  name: string;
  tier: "Core capability" | "Specialist capability";
  image: string;
  alt: string;
  manage: string;
  deliverable: string;
  scopeToConfirm: string;
}

export interface BusinessDivision {
  code: string;
  name: string;
  focus: string;
  functions: string[];
}

export interface ServiceLine {
  id: string;
  step: string;
  title: string;
  purpose: string;
  description: string;
  includes: string[];
  outcome: string;
}

export interface DeliveryStage {
  step: string;
  title: string;
  description: string;
  clientReceives: string;
}

export interface ApproachPrinciple {
  title: string;
  description: string;
}

export interface EntryPackage {
  id: string;
  name: string;
  feeGuide: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
}

export const COMPANY_IDENTITY = {
  name: "Tuppaman",
  ceo: "Tangi Iigonda",
  tagline: "Where instinct meets precision.",
  symbol: "The wolf",
  sisterCompany: "A sister company of Tangison Technologies CC",
  parentCompanyName: "Tangison Technologies CC",
  parentReg: "CC/2026/10147",
  parentOffice: "Windhoek West, Namibia",
  parentUrl: "https://tangison.com",
  studioUrl: "https://studio.tangison.com",
  positioning: "AI-First Independent Project Management & Delivery",
  promise: "One team. One point of accountability. Complete project visibility.",
  aiStatement:
    "AI-assisted programme forecasting, automated cost and schedule telemetry, and live risk intelligence backed by seasoned field leadership across Namibia.",
  market: "Namibia, nationwide",
  edition: "2027",
  capabilityStatementPdf: "/assets/aistudio/Tuppaman_Profile_Pattern_7fa53224.pdf",
} as const;

export const COMPANY_DIRECTION = {
  vision:
    "To become Namibia's most trusted AI-first independent project management and delivery firm.",
  mission:
    "To turn investment decisions into delivered operating assets through AI-assisted planning telemetry, transparent project controls, independent representation, and disciplined execution.",
} as const;

export const GOVERNANCE_PILLARS = [
  {
    title: "Client-side loyalty",
    detail: "Zero undisclosed contractor commissions or conflicts of interest.",
  },
  {
    title: "AI-verified reporting before commitment",
    detail: "Structured cost, critical-path schedule, and risk models reviewed prior to capital lock-in.",
  },
  {
    title: "Full auditability",
    detail: "Complete audit trails across procurement, variations, and milestone sign-offs.",
  },
] as const;

export const AI_DELIVERY_PILLARS = [
  {
    code: "01",
    title: "Predictive schedule modeling",
    detail: "AI-assisted critical-path scenario testing flags lead-time bottlenecks weeks before site mobilization.",
  },
  {
    code: "02",
    title: "Real-time cost & variance intelligence",
    detail: "Continuous tender benchmarking and variation tracking keep approved capital aligned with actual commitments.",
  },
  {
    code: "03",
    title: "Automated weekly decision packs",
    detail: "Field logs, milestone photos, and pending approvals are compiled into concise executive briefs.",
  },
] as const;

export const CONCEPT_PHASES = [
  { step: "01", title: "Feasibility and planning" },
  { step: "02", title: "Procurement" },
  { step: "03", title: "Execution control" },
  { step: "04", title: "Commissioning and operational handover" },
] as const;

export const STRATEGIC_ALLIANCE_STATEMENT =
  "Operating as a dedicated sister company of Tangison Technologies CC (Reg. CC/2026/10147) in Windhoek alongside strategic field partner Mendozer Investments, Tuppaman unites AI-first independent project governance, enterprise software and networks, commercial construction, cooling, and turnkey sector delivery under one accountable mandate." as const;

export interface StrategicPartner {
  id: string;
  name: string;
  role: string;
  url: string;
  summary: string;
  capabilities: string[];
}

export const STRATEGIC_PARTNERS: StrategicPartner[] = [
  {
    id: "tangison",
    name: "Tangison Technologies",
    role: "Sister Company · Operational Software, AI & Networks (CC/2026/10147)",
    url: "https://tangison.com",
    summary:
      "Tuppaman's sister technology company founded in Windhoek, engineering offline PostgreSQL software, Private AI systems, and FortiGate branch networks where physical projects connect to enterprise operations.",
    capabilities: [
      "Offline PostgreSQL & enterprise systems",
      "Self-hosted Private AI & branch telemetry",
      "FortiGate networks & institutional handover",
    ],
  },
  {
    id: "mendozer",
    name: "Mendozer Investments",
    role: "Multi-Sector Delivery & Engineering Partner",
    url: "https://mendozer.com",
    summary:
      "Operating since 2009 across construction, industrial cooling, logistics, energy, and multi-sector enterprise execution, strengthening field capacity nationwide.",
    capabilities: [
      "Commercial construction & cooling systems",
      "Industrial supply, logistics & fleet",
      "Energy & multi-sector turnkey capacity",
    ],
  },
];

export const SITE_CONTACT = {
  email: "contact@tpm.tangison.com",
  emailDomain: "tpm.tangison.com",
  primaryDomain: "https://tuppaman.tangison.com",
  altDomain: "https://tpm.tangison.com",
  phoneDisplay: "083 676 4338",
  phoneHref: "tel:+264836764338",
  whatsappHref: "https://wa.me/264836764338",
  baseRegion: "Namibia",
  tangisonUrl: "https://tangison.com",
  tangisonPartnersUrl: "https://www.tangison.com/partners",
  tangisonStudioUrl: "https://studio.tangison.com",
  mendozerUrl: "https://mendozer.com",
};

export const PROJECT_TYPES = [
  "End-to-End Project Management",
  "Project Development & Feasibility",
  "Project Planning & Controls",
  "Procurement Management",
  "Project Execution Management",
  "Project Recovery",
  "Commissioning & Handover",
  "Agriculture & Greenhouse Projects",
  "Construction & Infrastructure",
  "Industrial, Logistics & Manufacturing",
  "Technology & Enterprise ICT",
  "Energy, Tourism & Business Setup",
] as const;

export const PLANNING_OBJECTIVES = [
  "Establish a commercial or industrial facility",
  "Build or expand an agricultural operation",
  "Launch an enterprise ICT or automation project",
  "Open a new branch or relocate operations",
  "Represent an investor remotely in Namibia",
  "Recover a delayed or over-budget project",
] as const;

export const NAMIBIAN_REGIONS = [
  "Windhoek & Khomas",
  "Walvis Bay, Swakopmund & Erongo",
  "Northern Namibia",
  "Southern Namibia",
  "Central & Eastern Namibia",
  "Remote / International Investor",
] as const;

export const INVESTMENT_BRACKETS = [
  "N$500,000 to N$2 million",
  "N$2 million to N$5 million",
  "N$5 million to N$10 million",
  "N$10 million to N$20 million",
  "N$20 million+",
  "Still confirming budget",
] as const;

export const SERVICE_LINES: ServiceLine[] = [
  {
    id: "project-development",
    step: "01",
    title: "Project Development",
    purpose: "Concept, feasibility & business cases",
    description:
      "Turn early investment ideas into clear briefs, site assessments, and bankable project cases before committing capital.",
    includes: [
      "Concept scoping & site constraints",
      "Technical & regulatory mapping",
      "Feasibility & budget framing",
    ],
    outcome: "Decision clarity before long-term commitments.",
  },
  {
    id: "project-planning",
    step: "02",
    title: "Project Planning",
    purpose: "Scope, schedules & delivery strategy",
    description:
      "Define work packages, realistic timelines, baseline budgets, and governance registers tailored to Namibian operating conditions.",
    includes: [
      "Master critical-path programme",
      "Resource & consultant structure",
      "Risk & approval governance matrix",
    ],
    outcome: "An actionable blueprint before breaking ground.",
  },
  {
    id: "procurement-management",
    step: "03",
    title: "Procurement Management",
    purpose: "Tenders, selection & appointments",
    description:
      "Coordinate transparent bidding, vendor comparisons, and specialist appointments with zero contractor kickbacks or markups.",
    includes: [
      "Supplier & contractor shortlisting",
      "Structured tender evaluation",
      "Appointment & variation discipline",
    ],
    outcome: "Competitive pricing and clean accountability.",
  },
  {
    id: "project-execution",
    step: "04",
    title: "Project Execution Management",
    purpose: "Consultant, contractor & site coordination",
    description:
      "Act as single-point client representative coordinating engineers, builders, equipment suppliers, and timelines on site.",
    includes: [
      "Multi-party interface control",
      "Remote owner site verification",
      "Weekly progress leadership",
    ],
    outcome: "Seamless coordination while you run your business.",
  },
  {
    id: "project-controls",
    step: "05",
    title: "Project Controls",
    purpose: "Cost, schedule, risk & reporting",
    description:
      "Maintain strict discipline over approved budgets, committed spend, forecast final cost, schedule variance, and changes.",
    includes: [
      "Approved vs forecast cost tracking",
      "Risk & issue escalation logs",
      "Structured executive reporting",
    ],
    outcome: "Complete financial and schedule visibility.",
  },
  {
    id: "project-recovery",
    step: "06",
    title: "Project Recovery",
    purpose: "Diagnostics & distressed turnaround",
    description:
      "Step into stalled, delayed, or over-budget projects to verify actual physical status, cost to completion, and corrective actions.",
    includes: [
      "Independent health check audit",
      "True cost-to-complete forecast",
      "Bottleneck & contractor realignment",
    ],
    outcome: "Regained control and a realistic finish line.",
  },
  {
    id: "commissioning-handover",
    step: "07",
    title: "Commissioning & Handover",
    purpose: "Operational readiness & closeout",
    description:
      "Manage equipment installation, ICT, permits, defects resolution, and closeout documentation past practical completion.",
    includes: [
      "Equipment & ICT fit-out sequencing",
      "Snag list & statutory clearances",
      "As-built closeout & launch handover",
    ],
    outcome: "Keys handed over ready for operation.",
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: "agriculture",
    name: "Agriculture & Agro-Industrial",
    tier: "Core capability",
    image: "/images/tangison_agribusiness.jpg",
    alt: "Namibian greenhouse, irrigation hub, and cold-chain facility model",
    manage:
      "Establish greenhouse operations, irrigation schemes, processing hubs, and cold-chain facilities across Namibia from concept to harvest.",
    deliverable:
      "Unified scheduling across site prep, water, energy, greenhouse supply, technology, and launch.",
    scopeToConfirm:
      "Confirm water permits, environmental clearances, agronomists, and supplier warranties.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Agro-Processing",
    tier: "Core capability",
    image: "/images/tangison_manufacturing_1797161802326.jpg",
    alt: "Industrial manufacturing and processing facility model",
    manage:
      "Coordinate processing plants, packaging facilities, and production lines uniting civil works with plant commissioning.",
    deliverable:
      "Synchronized civil readiness, machinery delivery, utilities, and commissioning sign-off.",
    scopeToConfirm:
      "Confirm OEM plant specs, electrical load approvals, and industrial safety compliance.",
  },
  {
    id: "technology",
    name: "Technology & Enterprise ICT",
    tier: "Core capability",
    image: "/images/tangison_technology_1797161802441.jpg",
    alt: "Enterprise ICT, connectivity, and telemetry deployment model",
    manage:
      "Deliver software rollouts, digitisation, site telemetry, connectivity, and physical security alongside Tangison Technologies.",
    deliverable:
      "Single technology and infrastructure schedule aligned with operational launch.",
    scopeToConfirm:
      "Confirm software/hardware vendors, telecom compliance, and support SLAs.",
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    tier: "Core capability",
    image: "/images/tangison_construction_1797161801653.jpg",
    alt: "Commercial construction and structural development model",
    manage:
      "Manage commercial developments, offices, workshops, and infrastructure coordination for private owners and institutions.",
    deliverable:
      "Governed programme, transparent cost tracking, and defect-free closeout.",
    scopeToConfirm:
      "Confirm registered architects, structural engineers, QS, and municipal approvals.",
  },
  {
    id: "logistics",
    name: "Industrial & Logistics",
    tier: "Core capability",
    image: "/images/tangison_logistics_1797161803087.jpg",
    alt: "Freight distribution warehouse and logistics terminal model",
    manage:
      "Establish warehouses, truck depots, workshops, and distribution centres across Namibian transport and port corridors.",
    deliverable:
      "Integrated civil, yard, racking, and operational readiness handover.",
    scopeToConfirm:
      "Confirm corridor clearances, zoning, municipal approvals, and transport operators.",
  },
  {
    id: "energy",
    name: "Energy & Resources",
    tier: "Specialist capability",
    image: "/images/tangison_energy.jpg",
    alt: "Renewable solar and clean energy support facility model",
    manage:
      "Coordinate commercial solar, backup power, off-site resource depots, and water infrastructure with licensed engineering specialists.",
    deliverable:
      "Bankable briefs, multi-contractor alignment, and milestone-tracked delivery.",
    scopeToConfirm:
      "Confirm utility grid interconnect permits and licensed engineering sign-offs.",
  },
  {
    id: "tourism",
    name: "Tourism & Hospitality",
    tier: "Specialist capability",
    image: "/images/tangison_cleaning_1797161802131.jpg",
    alt: "Hospitality lodge and commercial interior development model",
    manage:
      "Coordinate lodges, accommodation builds, and hospitality upgrades protecting seasonal opening deadlines and build quality.",
    deliverable:
      "Phased build, FF&E fit-out coordination, and guest-ready operational handover.",
    scopeToConfirm:
      "Confirm environmental clearances, hospitality permits, and specialist fit-out vendors.",
  },
  {
    id: "enterprise",
    name: "Business & Enterprise Expansion",
    tier: "Specialist capability",
    image: "/images/tangison_security_1797161802430.jpg",
    alt: "Enterprise branch establishment and commercial access hub model",
    manage:
      "Manage new business establishment, branch rollouts, premises relocations, and government or corporate development programmes.",
    deliverable:
      "Clear scope, BIPA/NamRA/SSC alignment, compliance records, and operational readiness.",
    scopeToConfirm:
      "Confirm lease terms, statutory registrations, and licensed security/compliance partners.",
  },
];

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    code: "01",
    name: "Business Development",
    focus: "Tenders, proposals, partnerships, and client acquisition.",
    functions: [
      "Tender monitoring & qualification",
      "Technical & commercial proposals",
      "Partner & investor onboarding",
    ],
  },
  {
    code: "02",
    name: "Project Delivery",
    focus: "Planning, procurement, execution oversight, and handover.",
    functions: [
      "Master schedules & site coordination",
      "Procurement & interface alignment",
      "Commissioning & operational handover",
    ],
  },
  {
    code: "03",
    name: "Project Controls",
    focus: "Scheduling, cost control, risk management, and reporting.",
    functions: [
      "Baseline budget & forecast tracking",
      "Change control & variance reviews",
      "Risk, issue & decision logs",
    ],
  },
  {
    code: "04",
    name: "Corporate Services",
    focus: "Finance, compliance, contracts, and administration.",
    functions: [
      "Transparent client fee structure",
      "BIPA, NamRA & SSC readiness",
      "Audit-ready closeout records",
    ],
  },
];

export const TANGISON_PARTNERSHIP_PILLARS = [
  {
    code: "01",
    title: "Tangison Technologies Alliance",
    description:
      "Tangison Technologies recognizes Tuppaman as its Namibian delivery partner where physical infrastructure meets ICT, connectivity, and field execution.",
  },
  {
    code: "02",
    title: "Unified Infrastructure & ICT Delivery",
    description:
      "Civil works, agricultural systems, telemetry, security, and enterprise IT ship under one coordinated launch schedule.",
  },
  {
    code: "03",
    title: "Registered Specialist Ecosystem",
    description:
      "Supported by independent civil engineers, architects, quantity surveyors, agronomists, and contractors across Namibia.",
  },
] as const;

export const DELIVERY_SEQUENCE: DeliveryStage[] = [
  {
    step: "01",
    title: "Discover",
    description: "Clarify investment goals, constraints, and launch targets.",
    clientReceives: "Project brief & readiness review",
  },
  {
    step: "02",
    title: "Define",
    description: "Establish technical scope, specialist team, and budget.",
    clientReceives: "Project definition report",
  },
  {
    step: "03",
    title: "Plan",
    description: "Build the master programme, procurement plan, and risk log.",
    clientReceives: "Project execution plan",
  },
  {
    step: "04",
    title: "Procure",
    description: "Coordinate competitive tenders and transparent appointments.",
    clientReceives: "Appointment & tender records",
  },
  {
    step: "05",
    title: "Deliver",
    description: "Manage execution with strict schedule and cost reporting.",
    clientReceives: "Weekly executive progress packs",
  },
  {
    step: "06",
    title: "Activate",
    description: "Coordinate equipment, ICT, permits, and staff mobilization.",
    clientReceives: "Operational readiness clearance",
  },
  {
    step: "07",
    title: "Close",
    description: "Clear snags, compile as-built records, and sign off accounts.",
    clientReceives: "Project closeout archive",
  },
];

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    title: "Independent by design",
    description:
      "Zero undisclosed commissions or markups. Regulated engineering, architecture, and QS duties stay with licensed specialists.",
  },
  {
    title: "Complete visibility",
    description:
      "Every mandate tracks approved budget, forecast cost, milestones, risks, and pending decisions in one place.",
  },
  {
    title: "Where instinct meets precision",
    description:
      "Practical leadership on the ground backed by disciplined project controls until your operation is running.",
  },
];

export const ENTRY_PACKAGES: EntryPackage[] = [
  {
    id: "readiness",
    name: "Project Readiness Assessment",
    feeGuide: "From N$5,000",
    timeline: "5–7 days",
    idealFor: "Testing feasibility before committing capital",
    deliverables: [
      "Scope & constraint brief",
      "Key risks & permits map",
      "Required specialist appointments",
      "Preliminary timeline & steps",
    ],
  },
  {
    id: "execution-plan",
    name: "Project Execution Plan",
    feeGuide: "From N$15,000",
    timeline: "2–3 weeks",
    idealFor: "Preparing approved projects for procurement",
    deliverables: [
      "Defined delivery strategy",
      "Master project programme",
      "Preliminary budget & tender plan",
      "Risk & decision register",
    ],
  },
  {
    id: "oversight",
    name: "Independent Oversight",
    feeGuide: "From N$12,500 / month",
    timeline: "Monthly retainer",
    idealFor: "Ongoing neutral control & remote representation",
    deliverables: [
      "Verified site inspections",
      "Budget & variation tracking",
      "Weekly photo & status packs",
      "Decision & risk escalation",
    ],
  },
];

export const INDEPENDENCE_COMMITMENTS = [
  "No undisclosed contractor commissions or referral fees",
  "No hidden supplier or equipment markups",
  "Open-book competitive tendering across specialists",
  "Clear separation from reserved engineering, QS, and architectural statutory roles",
  "Documented client approval gates on all commitments",
  "Transparent expenditure and forecast cost reporting",
] as const;
