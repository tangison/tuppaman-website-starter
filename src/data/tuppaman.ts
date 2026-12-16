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
    "AI-assisted programme forecasting and cost controls backed by field leadership across Namibia.",
  market: "Namibia, nationwide",
  edition: "2027",
  capabilityStatementPdf: "/assets/aistudio/Tuppaman_Profile_Pattern_7fa53224.pdf",
} as const;

export const COMPANY_DIRECTION = {
  vision:
    "Namibia's trusted AI-first independent project delivery firm.",
  mission:
    "Turn investment decisions into operating assets through transparent controls and disciplined execution.",
} as const;

export const GOVERNANCE_PILLARS = [
  {
    title: "Client-side loyalty",
    detail: "Zero undisclosed commissions or conflicts.",
  },
  {
    title: "Verified controls",
    detail: "Cost, schedule, and risk models reviewed before commitment.",
  },
  {
    title: "Full auditability",
    detail: "Clear records across tenders, variations, and sign-offs.",
  },
] as const;

export const AI_DELIVERY_PILLARS = [
  {
    code: "01",
    title: "Predictive scheduling",
    detail: "Critical-path modeling flags lead-time bottlenecks early.",
  },
  {
    code: "02",
    title: "Cost variance tracking",
    detail: "Tender benchmarks and variations stay aligned with approved capital.",
  },
  {
    code: "03",
    title: "Weekly decision packs",
    detail: "Site logs, photos, and pending approvals in one concise brief.",
  },
] as const;

export const CONCEPT_PHASES = [
  { step: "01", title: "Feasibility & planning" },
  { step: "02", title: "Procurement" },
  { step: "03", title: "Execution control" },
  { step: "04", title: "Operational handover" },
] as const;

export const STRATEGIC_ALLIANCE_STATEMENT =
  "A sister company of Tangison Technologies CC (Reg. CC/2026/10147) in Windhoek alongside delivery partner Mendozer Investments, uniting AI project governance, enterprise ICT, construction, and industrial systems across Namibia." as const;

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
    purpose: "Feasibility & business cases",
    description:
      "Turn investment ideas into clear briefs, site assessments, and bankable cases.",
    includes: [
      "Concept scoping & site checks",
      "Permit & regulatory mapping",
      "Budget framing",
    ],
    outcome: "Decision clarity before capital commitment.",
  },
  {
    id: "project-planning",
    step: "02",
    title: "Project Planning",
    purpose: "Scope, schedules & governance",
    description:
      "Define work packages, realistic timelines, baseline budgets, and risk registers.",
    includes: [
      "Master critical-path programme",
      "Specialist team structure",
      "Risk & approval matrix",
    ],
    outcome: "An actionable blueprint before breaking ground.",
  },
  {
    id: "procurement-management",
    step: "03",
    title: "Procurement Management",
    purpose: "Tenders & appointments",
    description:
      "Run transparent bidding and vendor evaluations with zero contractor markups.",
    includes: [
      "Contractor shortlisting",
      "Tender comparison",
      "Contract & variation discipline",
    ],
    outcome: "Competitive pricing and clean accountability.",
  },
  {
    id: "project-execution",
    step: "04",
    title: "Project Execution Management",
    purpose: "Site & contractor coordination",
    description:
      "Represent the client on site, synchronizing engineers, builders, and suppliers.",
    includes: [
      "Multi-party coordination",
      "Remote owner site verification",
      "Weekly progress leadership",
    ],
    outcome: "Steady progress while you run your business.",
  },
  {
    id: "project-controls",
    step: "05",
    title: "Project Controls",
    purpose: "Cost, schedule & risk control",
    description:
      "Track approved budgets, forecast final cost, schedule variance, and changes.",
    includes: [
      "Approved vs forecast spend",
      "Risk & issue escalation",
      "Weekly executive reporting",
    ],
    outcome: "Complete financial and schedule visibility.",
  },
  {
    id: "project-recovery",
    step: "06",
    title: "Project Recovery",
    purpose: "Distressed project turnaround",
    description:
      "Audit stalled or over-budget projects to verify cost to complete and realign delivery.",
    includes: [
      "Site health check audit",
      "Cost-to-complete forecast",
      "Contractor realignment",
    ],
    outcome: "Regained control and a realistic finish line.",
  },
  {
    id: "commissioning-handover",
    step: "07",
    title: "Commissioning & Handover",
    purpose: "Operational readiness",
    description:
      "Coordinate equipment, ICT, permits, snag closeout, and handover through day one.",
    includes: [
      "Equipment & ICT sequencing",
      "Snag clearance & permits",
      "As-built closeout archive",
    ],
    outcome: "Keys handed over ready to operate.",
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
      "Greenhouses, irrigation schemes, and cold-chain hubs managed from concept to harvest.",
    deliverable: "Unified site, water, power, and supplier schedule.",
    scopeToConfirm: "Water permits, environmental clearances, and OEM warranties.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Agro-Processing",
    tier: "Core capability",
    image: "/images/tangison_manufacturing_1797161802326.jpg",
    alt: "Industrial manufacturing and processing facility model",
    manage:
      "Processing plants and production lines uniting civil works with plant commissioning.",
    deliverable: "Synchronized civil readiness and machinery sign-off.",
    scopeToConfirm: "OEM specs, electrical load approvals, and safety compliance.",
  },
  {
    id: "technology",
    name: "Technology & Enterprise ICT",
    tier: "Core capability",
    image: "/images/tangison_technology_1797161802441.jpg",
    alt: "Enterprise ICT, connectivity, and telemetry deployment model",
    manage:
      "Software rollouts, connectivity, and site telemetry alongside Tangison Technologies.",
    deliverable: "Single IT and infrastructure launch schedule.",
    scopeToConfirm: "Vendor SLAs, hardware lead times, and telecom compliance.",
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    tier: "Core capability",
    image: "/images/tangison_construction_1797161801653.jpg",
    alt: "Commercial construction and structural development model",
    manage:
      "Commercial buildings, offices, and workshops for private owners and institutions.",
    deliverable: "Governed programme, budget tracking, and snag-free closeout.",
    scopeToConfirm: "Registered engineers, architects, QS, and municipal approvals.",
  },
  {
    id: "logistics",
    name: "Industrial & Logistics",
    tier: "Core capability",
    image: "/images/tangison_logistics_1797161803087.jpg",
    alt: "Freight distribution warehouse and logistics terminal model",
    manage:
      "Warehouses, truck depots, and distribution centres across Namibian transport corridors.",
    deliverable: "Integrated civil, yard, racking, and operational handover.",
    scopeToConfirm: "Zoning, corridor clearances, and municipal approvals.",
  },
  {
    id: "energy",
    name: "Energy & Resources",
    tier: "Specialist capability",
    image: "/images/tangison_energy.jpg",
    alt: "Renewable solar and clean energy support facility model",
    manage:
      "Commercial solar, backup power, and water systems with licensed engineers.",
    deliverable: "Bankable briefs and milestone-tracked installation.",
    scopeToConfirm: "Grid interconnect permits and licensed engineering sign-offs.",
  },
  {
    id: "tourism",
    name: "Tourism & Hospitality",
    tier: "Specialist capability",
    image: "/images/tangison_cleaning_1797161802131.jpg",
    alt: "Hospitality lodge and commercial interior development model",
    manage:
      "Lodges and hospitality builds protecting seasonal deadlines and finish quality.",
    deliverable: "Phased build, FF&E fit-out, and guest-ready handover.",
    scopeToConfirm: "Environmental clearances, permits, and fit-out vendors.",
  },
  {
    id: "enterprise",
    name: "Business & Enterprise Expansion",
    tier: "Specialist capability",
    image: "/images/tangison_security_1797161802430.jpg",
    alt: "Enterprise branch establishment and commercial access hub model",
    manage:
      "New business launches, branch rollouts, and premises relocations nationwide.",
    deliverable: "Aligned scope, statutory compliance, and day-one readiness.",
    scopeToConfirm: "Leases, BIPA/NamRA/SSC filings, and licensed security partners.",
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
    clientReceives: "Readiness review",
  },
  {
    step: "02",
    title: "Define",
    description: "Establish technical scope, specialist team, and budget.",
    clientReceives: "Definition report",
  },
  {
    step: "03",
    title: "Plan",
    description: "Build master programme, procurement plan, and risk log.",
    clientReceives: "Execution plan",
  },
  {
    step: "04",
    title: "Procure",
    description: "Coordinate competitive tenders and appointments.",
    clientReceives: "Tender records",
  },
  {
    step: "05",
    title: "Deliver",
    description: "Control site progress, cost, and variations weekly.",
    clientReceives: "Weekly progress packs",
  },
  {
    step: "06",
    title: "Activate",
    description: "Sequence equipment, ICT, permits, and mobilization.",
    clientReceives: "Operational clearance",
  },
  {
    step: "07",
    title: "Close",
    description: "Resolve snags, as-built files, and final accounts.",
    clientReceives: "Closeout archive",
  },
];

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    title: "Independent by design",
    description:
      "Zero commissions or markups. Statutory roles remain with licensed specialists.",
  },
  {
    title: "Complete visibility",
    description:
      "Approved budget, forecast cost, milestones, and risks tracked in one place.",
  },
  {
    title: "Instinct meets precision",
    description:
      "On-site leadership and disciplined controls until your operation runs.",
  },
];

export const ENTRY_PACKAGES: EntryPackage[] = [
  {
    id: "readiness",
    name: "Project Readiness Assessment",
    feeGuide: "From N$5,000",
    timeline: "5 to 7 days",
    idealFor: "Feasibility before committing capital",
    deliverables: [
      "Scope & permits brief",
      "Specialist requirements",
      "Preliminary timeline",
    ],
  },
  {
    id: "execution-plan",
    name: "Project Execution Plan",
    feeGuide: "From N$15,000",
    timeline: "2 to 3 weeks",
    idealFor: "Approved projects entering procurement",
    deliverables: [
      "Master critical-path schedule",
      "Budget & tender plan",
      "Risk & decision register",
    ],
  },
  {
    id: "oversight",
    name: "Independent Oversight",
    feeGuide: "From N$12,500 / month",
    timeline: "Monthly retainer",
    idealFor: "Neutral control & remote representation",
    deliverables: [
      "Verified site inspections",
      "Budget & variation tracking",
      "Weekly photo & status packs",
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
