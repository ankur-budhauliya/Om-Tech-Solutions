export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  summary: string;
  commonChallenges: string[];
  illustrativeUseCases: {
    title: string;
    description: string;
  }[];
  relevantServiceSlugs: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "financial-services",
    index: "01",
    name: "Financial Services & Insurance",
    summary:
      "Organizations managing high-trust digital channels, strict governance requirements, and multi-system customer workflows.",
    commonChallenges: [
      "Legacy core platforms limiting modern self-service digital experiences",
      "Strict access control, auditability, and data governance requirements",
      "Fragmented customer data spread across operational and reporting systems",
    ],
    illustrativeUseCases: [
      {
        title: "Self-Service Policy & Account Portals",
        description:
          "Unified role-aware web and mobile portals streamlining document access, service requests, and status tracking.",
      },
      {
        title: "Governed Reporting & Risk Dashboards",
        description:
          "Automated analytical pipelines consolidating operational data for timely compliance and portfolio visibility.",
      },
    ],
    relevantServiceSlugs: ["liferay-solutions", "big-data-analytics", "it-strategy-consulting"],
  },
  {
    id: "manufacturing-supply-chain",
    index: "02",
    name: "Manufacturing & Supply Chain",
    summary:
      "Operations-heavy enterprises coordinating suppliers, distributors, inventory systems, and multi-site execution.",
    commonChallenges: [
      "Disconnected supplier, warehouse, and ERP workflows relying on manual updates",
      "Limited real-time visibility into inventory, order progress, and bottlenecks",
      "Complex partner onboarding across diverse regions and system standards",
    ],
    illustrativeUseCases: [
      {
        title: "B2B Dealer & Supplier Portals",
        description:
          "Digital hubs connecting external partners to catalogs, order histories, documentation, and ERP-backed status views.",
      },
      {
        title: "Operational Analytics & ERP Integration",
        description:
          "Consolidated supply chain reporting and API-driven workflow automation linking production and planning systems.",
      },
    ],
    relevantServiceSlugs: ["erp-solutions", "liferay-solutions", "big-data-analytics"],
  },
  {
    id: "healthcare-life-sciences",
    index: "03",
    name: "Healthcare & Life Sciences",
    summary:
      "Institutions balancing accessible digital experiences with sensitive data handling and reliable system interoperability.",
    commonChallenges: [
      "Siloed administrative platforms hindering smooth coordination across teams",
      "Heightened requirements for privacy, security boundaries, and audit readiness",
      "Training clinicians, staff, or partners on evolving digital systems",
    ],
    illustrativeUseCases: [
      {
        title: "Secure Provider & Partner Knowledge Portals",
        description:
          "Structured content hubs organizing policies, resources, and role-based workflows with clear governance.",
      },
      {
        title: "Staff Enablement & Mobile Field Apps",
        description:
          "Accessible learning platforms and mobile workflow tools supporting distributed care and administrative teams.",
      },
    ],
    relevantServiceSlugs: [
      "learning-and-development",
      "mobile-application-development",
      "dedicated-software-development",
    ],
  },
  {
    id: "retail-commerce",
    index: "04",
    name: "Retail & Digital Commerce",
    summary:
      "Customer-centric brands uniting storefronts, inventory operations, loyalty experiences, and analytics.",
    commonChallenges: [
      "Inconsistent customer experiences across web, mobile, and back-office channels",
      "Difficulty reconciling order, return, and fulfillment data across platforms",
      "Pressure to launch new digital features rapidly without degrading reliability",
    ],
    illustrativeUseCases: [
      {
        title: "Omnichannel Mobile & Web Experiences",
        description:
          "Fast, responsive mobile and portal applications connected to centralized catalog and fulfillment APIs.",
      },
      {
        title: "Merchandising & Operational Intelligence",
        description:
          "Unified analytics views surfacing product performance, channel trends, and inventory health.",
      },
    ],
    relevantServiceSlugs: ["mobile-application-development", "big-data-analytics", "erp-solutions"],
  },
  {
    id: "education-training",
    index: "05",
    name: "Education & Enterprise Learning",
    summary:
      "Organizations building scalable digital learning ecosystems, student portals, and technical enablement platforms.",
    commonChallenges: [
      "Outdated portals creating friction for learners, instructors, and administrators",
      "Fragmented content libraries lacking clear progress or competency visibility",
      "Scaling onboarding programs consistently across geographically distributed cohorts",
    ],
    illustrativeUseCases: [
      {
        title: "Unified Learning & Community Portals",
        description:
          "Accessible digital environments bringing courses, resource libraries, SSO, and administrative workflows together.",
      },
      {
        title: "Learning Analytics & Mobile Access",
        description:
          "Responsive mobile learning experiences paired with reporting dashboards to track engagement and completion patterns.",
      },
    ],
    relevantServiceSlugs: [
      "learning-and-development",
      "liferay-solutions",
      "mobile-application-development",
    ],
  },
  {
    id: "technology-saas",
    index: "06",
    name: "Technology & Professional Services",
    summary:
      "Product companies and service firms scaling custom software platforms, internal tooling, and advisory-led delivery.",
    commonChallenges: [
      "Engineering backlogs outpacing internal hiring and platform maintenance capacity",
      "Evolving early architectures toward enterprise-grade modularity and reliability",
      "Integrating analytics and customer-facing portals into core SaaS offerings",
    ],
    illustrativeUseCases: [
      {
        title: "Dedicated Product Engineering Squads",
        description:
          "Collaborative full-stack teams building new platform modules, APIs, and modern frontend experiences.",
      },
      {
        title: "Architecture Modernization & Advisory",
        description:
          "Structured technical audits, refactoring roadmaps, and embedded analytics layers supporting sustainable scale.",
      },
    ],
    relevantServiceSlugs: [
      "dedicated-software-development",
      "it-strategy-consulting",
      "big-data-analytics",
    ],
  },
];
