export type Capability = {
  slug: string;
  index: string;
  title: string;
  short: string;
  lead: string;
  description: string;
  icon: string;
  heroObject: string;
  hardware: { src: string; alt: string; caption: string }[];
  sections: { eyebrow: string; heading: string; body: string[] }[];
  cta: { label: string; href: string };
  primaryAccent: "bone" | "charcoal";
};

const obj = (name: string) => `/assets/webp/objects/${name}.webp`;

export const capabilities: Capability[] = [
  {
    slug: "farming-agriculture",
    index: "01",
    title: "Farming & Agriculture",
    short: "Farming & Agriculture",
    lead: "Production systems shaped around Namibian land, water and weather.",
    description:
      "Dryland and irrigated production, soil and water visibility, and operational support that holds up in real field conditions.",
    icon: "/assets/icons/farming-agriculture.svg",
    heroObject: obj("soil-moisture-probe"),
    hardware: [
      { src: obj("soil-moisture-probe"), alt: "Conceptual soil moisture probe", caption: "Soil moisture probe" },
      { src: obj("inline-irrigation-water-meter"), alt: "Conceptual inline irrigation water meter", caption: "Inline water meter" },
      { src: obj("irrigation-solenoid-valve"), alt: "Conceptual irrigation solenoid valve", caption: "Solenoid valve" },
      { src: obj("solar-water-pump-assembly"), alt: "Conceptual solar water pump assembly", caption: "Solar pump assembly" },
    ],
    sections: [
      {
        eyebrow: "Production context",
        heading: "Built for Namibian conditions",
        body: [
          "Farming in Namibia rewards discipline. Soils are variable, rainfall is uneven, and water is the constraint that quietly governs every decision. Tuppaman frames farming as a system, not a single crop cycle, so that soil, water, equipment and observation support each other instead of competing for attention.",
          "The work starts with what the land is actually doing. From there, irrigation, scheduling, crop choice and operational support can be aligned to a single picture of the field rather than to assumptions carried over from a different geography.",
        ],
      },
      {
        eyebrow: "Resource visibility",
        heading: "See water before it becomes a crisis",
        body: [
          "Most production losses start as invisible water stress. Moisture probes, inline meters and controlled valves turn water from a monthly bill into a live signal that can be acted on this week, not next season.",
          "Visibility is framed as an operational habit, not a product purchase. The same instruments that protect a crop also inform scheduling, equipment use and the conversations that happen between an operator and a partner.",
        ],
      },
      {
        eyebrow: "Operational support",
        heading: "Crop and field support that compounds",
        body: [
          "Hardware alone does not improve a season. Tuppaman pairs field instrumentation with operational support so that decisions can be made on evidence, recorded cleanly, and reviewed when the next cycle begins.",
          "The goal is a farming operation that becomes easier to run over time, not one that accumulates complexity every season.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "bone",
  },
  {
    slug: "agro-processing-manufacturing",
    index: "02",
    title: "Agro-Processing & Manufacturing",
    short: "Agro-Processing & Manufacturing",
    lead: "Turning raw agricultural output into repeatable, controlled production.",
    description:
      "Animal feed production, aquaponics system manufacturing and processing lines designed around real material, energy and labour constraints.",
    icon: "/assets/icons/agro-processing.svg",
    heroObject: obj("animal-feed-pellets-and-sack"),
    hardware: [
      { src: obj("animal-feed-pellets-and-sack"), alt: "Conceptual animal feed pellets and sack", caption: "Animal feed pellets" },
      { src: obj("feed-processing-auger"), alt: "Conceptual feed processing auger", caption: "Processing auger" },
      { src: obj("modular-aquaponics-grow-bed"), alt: "Conceptual modular aquaponics grow bed", caption: "Aquaponics grow bed" },
      { src: obj("nutrient-dosing-manifold"), alt: "Conceptual nutrient dosing manifold", caption: "Dosing manifold" },
    ],
    sections: [
      {
        eyebrow: "From raw to repeatable",
        heading: "Production that holds its tolerance",
        body: [
          "Agro-processing is where agriculture meets industrial discipline. A repeatable product, whether feed, dosed nutrient or fabricated system, depends on controlled inputs, predictable machinery and operators who can hold a tolerance across shifts.",
          "Tuppaman frames manufacturing as the part of the operating system that turns agricultural knowledge into something a partner can buy, install or scale.",
        ],
      },
      {
        eyebrow: "Animal feed capability",
        heading: "Feed as a system, not a commodity",
        body: [
          "Feed is framed as a manufactured product with controlled inputs, not a bulk purchase. Augers, dies, packaging and material handling are selected to match the energy, throughput and labour profile of the site, not to imitate a larger facility.",
          "The capability is presented as production framing rather than a claim of an operating plant, until facility evidence is supplied.",
        ],
      },
      {
        eyebrow: "Aquaponics manufacturing",
        heading: "Built as modular, serviceable systems",
        body: [
          "Aquaponics is positioned as a manufactured, modular system, not a one-off installation. Grow beds, dosing manifolds and control hardware are designed to be assembled, inspected and serviced on a real operating rhythm.",
          "This framing keeps aquaponics as a production capability rather than a research artefact, while leaving operational claims to be confirmed with the client.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "charcoal",
  },
  {
    slug: "agricultural-technology",
    index: "03",
    title: "Agricultural Technology",
    short: "Agricultural Technology",
    lead: "Sensing, precision hardware and operational software that work as one system.",
    description:
      "Sensors, drones, edge units and operational software positioning, framed as capabilities rather than deployed products.",
    icon: "/assets/icons/agricultural-technology.svg",
    heroObject: obj("precision-farming-drone"),
    hardware: [
      { src: obj("agricultural-sensor-test-board"), alt: "Conceptual agricultural sensor test board", caption: "Sensor test board" },
      { src: obj("farm-edge-computing-unit"), alt: "Conceptual farm edge computing unit", caption: "Edge computing unit" },
      { src: obj("precision-farming-drone"), alt: "Conceptual precision farming drone", caption: "Precision farming drone" },
      { src: obj("rugged-farm-operations-tablet"), alt: "Conceptual rugged farm operations tablet", caption: "Operations tablet" },
    ],
    sections: [
      {
        eyebrow: "Sensing and field visibility",
        heading: "Make the field legible",
        body: [
          "Sensors turn invisible stress into something an operator can act on. Tuppaman frames sensing as the first layer of an agricultural technology stack, not a finished product, with hardware selected to match the conditions it has to survive.",
          "Sensor test boards and edge units are positioned as capabilities, not as proof of a deployed network, until operational evidence is supplied.",
        ],
      },
      {
        eyebrow: "Precision-farming systems",
        heading: "Act on what the field is telling you",
        body: [
          "Precision farming connects measurement to action. Drones, controlled valves and dosing equipment are framed as the response layer, the part of the system that turns a measurement into a change in the field.",
          "The capability is presented as a system story. Specific deployments, acreages and results remain unverified until the client supplies operational evidence.",
        ],
      },
      {
        eyebrow: "Operational software",
        heading: "CRM and ERP positioning, not a live product",
        body: [
          "Operational software is positioned as the layer that records what the farm did and what it cost. Tuppaman frames CRM and ERP capabilities as planning, not as a live customer dashboard or simulated data feed.",
          "No live product, customer database or simulated dashboard is implied. The framing is for partner and procurement conversations, not for end-user sign-up.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "bone",
  },
  {
    slug: "ict",
    index: "04",
    title: "ICT",
    short: "ICT",
    lead: "Practical information and communication technology for operating sites.",
    description:
      "Devices, network integration and operational reporting for sites that need information to flow between field, office and partner.",
    icon: "/assets/icons/ict.svg",
    heroObject: obj("farm-edge-computing-unit"),
    hardware: [
      { src: obj("farm-edge-computing-unit"), alt: "Conceptual farm edge computing unit", caption: "Edge computing unit" },
      { src: obj("rugged-farm-operations-tablet"), alt: "Conceptual rugged farm operations tablet", caption: "Operations tablet" },
    ],
    sections: [
      {
        eyebrow: "Practical ICT",
        heading: "ICT that survives the site",
        body: [
          "ICT on an operating site is not the same as office IT. Devices have to survive dust, heat, intermittent power and unreliable connectivity. Tuppaman frames ICT as the practical layer that keeps information flowing between field, office and partner.",
          "Edge units and rugged tablets are positioned as capability components, selected for the conditions they will actually operate in, not for an idealised indoor environment.",
        ],
      },
      {
        eyebrow: "Network and workflow",
        heading: "Connect the device, not just the dashboard",
        body: [
          "A field device that cannot reach the office is an expensive paperweight. Tuppaman frames ICT as the integration of devices, network and workflow, not the purchase of a single piece of hardware.",
          "The capability covers device selection, connectivity planning and the workflow changes needed to make information usable, not only collected.",
        ],
      },
      {
        eyebrow: "Operational reporting",
        heading: "Reporting the operation can act on",
        body: [
          "Operational reporting is framed as the output of an ICT system, not its purpose. Reports that nobody reads are a failure of the system, not the operator.",
          "The capability is positioned around information flow that supports decisions, not around dashboards that perform visibility without producing action.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "charcoal",
  },
  {
    slug: "research-development",
    index: "05",
    title: "Research & Development",
    short: "Research & Development",
    lead: "Applied research, field observation, prototyping and system testing.",
    description:
      "Applied research and prototyping, framed as a discipline rather than a product, with field observation and system testing at its centre.",
    icon: "/assets/icons/research-development.svg",
    heroObject: obj("soil-research-sample-kit"),
    hardware: [
      { src: obj("soil-research-sample-kit"), alt: "Conceptual soil research sample kit", caption: "Soil research sample kit" },
      { src: obj("agricultural-sensor-test-board"), alt: "Conceptual agricultural sensor test board", caption: "Sensor test board" },
    ],
    sections: [
      {
        eyebrow: "Applied research",
        heading: "Research that is built to be used",
        body: [
          "Tuppaman frames research as an applied discipline, not an academic exercise. The work is shaped by the questions an operating site is actually trying to answer, not by topics that read well in a report.",
          "Outputs are intended to inform decisions, designs and prototypes, with field observation as the starting point rather than a final step.",
        ],
      },
      {
        eyebrow: "Field observation",
        heading: "Sample before you build",
        body: [
          "Field observation and sample collection are positioned as the foundation of credible prototyping. Soil sample kits, sensor test boards and structured observation turn a hunch into something that can be tested.",
          "The capability is presented as a discipline, not as proof of specific research results. Findings remain unpublished until verified and reviewed.",
        ],
      },
      {
        eyebrow: "Prototyping and testing",
        heading: "Build, test, decide",
        body: [
          "Prototyping and system testing are framed as the closing loop of research. A prototype is only useful if it can be tested, observed and either improved or set aside.",
          "Insights produced through this loop are recorded for the operation, not fabricated for marketing. Verified findings can move to the Insights index when approved for publication.",
        ],
      },
    ],
    cta: { label: "Read insights", href: "/insights" },
    primaryAccent: "bone",
  },
  {
    slug: "consulting-training",
    index: "06",
    title: "Consulting & Training",
    short: "Consulting & Training",
    lead: "Operational, technical and capability advisory for partners and teams.",
    description:
      "Advisory, capability development and practical training framed around real operating questions, without invented accreditation.",
    icon: "/assets/icons/consulting-training.svg",
    heroObject: obj("consulting-notebook-and-plans"),
    hardware: [
      { src: obj("consulting-notebook-and-plans"), alt: "Conceptual consulting notebook and plans", caption: "Notebook and plans" },
    ],
    sections: [
      {
        eyebrow: "Advisory",
        heading: "Operational and technical advisory",
        body: [
          "Tuppaman frames consulting as a structured working relationship, not a deliverable drop. Advisory covers operational questions, technical decisions and the trade-offs that arise when an agricultural or technology system has to operate under real conditions.",
          "The capability is positioned around the questions a partner is actually trying to answer, with notebooks, plans and working sessions as the artefacts of the engagement.",
        ],
      },
      {
        eyebrow: "Capability development",
        heading: "Build the team, not just the deck",
        body: [
          "Capability development is framed as practical training that leaves the partner's team able to operate the system after the engagement ends. The aim is independence, not dependence.",
          "No course accreditation, certification or curriculum is claimed. Training is positioned as practical capability transfer, reviewed against the partner's real operating needs.",
        ],
      },
      {
        eyebrow: "Workshop format",
        heading: "Workshops without invented accreditation",
        body: [
          "Workshops and engagement formats are framed around the partner's questions, not around a fixed catalogue of courses. The format is selected to fit the work, not the other way around.",
          "No accreditation body, certification registry or training partnership is implied. Engagement terms are agreed with the partner before work begins.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "charcoal",
  },
  {
    slug: "supply-goods-services",
    index: "07",
    title: "Supply of Goods & Services",
    short: "Supply of Goods & Services",
    lead: "Procurement, supply and tendered delivery for public and private partners.",
    description:
      "Procurement and supply positioning for government and private-sector partners, with product categories presented only after a confirmed catalogue.",
    icon: "/assets/icons/supply-services.svg",
    heroObject: obj("agricultural-supply-crates"),
    hardware: [
      { src: obj("agricultural-supply-crates"), alt: "Conceptual agricultural supply crates", caption: "Supply crates" },
    ],
    sections: [
      {
        eyebrow: "Procurement positioning",
        heading: "A structured supply partner",
        body: [
          "Tuppaman frames supply as a structured procurement relationship, not a retail counter. The capability is positioned for partners who need a supplier that can hold a specification, a delivery window and a chain of communication.",
          "Product categories are presented only after a confirmed catalogue exists, so that listed items are real and available rather than aspirational.",
        ],
      },
      {
        eyebrow: "Inquiry paths",
        heading: "Public and private sector",
        body: [
          "Inquiry paths are framed for both government procurement teams and private-sector operators. The capability is positioned for tender and partnership conversations, not for instant checkout.",
          "Tender-ready claims are not published until registration, compliance and operational evidence are supplied and verified. The language stays at inquiry and partnership until that evidence exists.",
        ],
      },
      {
        eyebrow: "Catalogue",
        heading: "Real categories, not a placeholder",
        body: [
          "The supply catalogue is intentionally not shown on this page. Listed products, prices, stock levels and delivery terms are presented only after a confirmed catalogue is supplied.",
          "Partners who need a category overview before that point are invited to start a tender or partnership inquiry, where the conversation can be matched to the actual requirement.",
        ],
      },
    ],
    cta: { label: "Start an inquiry", href: "/contact" },
    primaryAccent: "bone",
  },
];

export const capabilityBySlug = (slug: string): Capability | undefined =>
  capabilities.find((capability) => capability.slug === slug);

export const capabilitySlugs = capabilities.map((capability) => capability.slug);
