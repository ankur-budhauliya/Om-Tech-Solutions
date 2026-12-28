export type ServiceIconKey =
  | "layers"
  | "database"
  | "workflow"
  | "smartphone"
  | "graduation-cap"
  | "compass"
  | "code";

export type ServiceCategoryId =
  | "enterprise-platforms"
  | "data-intelligence"
  | "digital-engineering"
  | "advisory-enablement";

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  tagline: string;
  description: string;
  serviceSlugs: string[];
}

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  categoryId: ServiceCategoryId;
  icon: ServiceIconKey;
  eyebrow: string;
  summary: string;
  heroHeadline: string;
  overview: string[];
  focusTags: string[];
  capabilities: ServiceCapability[];
  challenges: {
    title: string;
    description: string;
  }[];
  approach: {
    step: string;
    title: string;
    description: string;
  }[];
  deliverableHighlights: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  featuredInExpertise?: boolean;
  expertiseCaption?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "enterprise-platforms",
    index: "01",
    title: "Enterprise Platforms",
    tagline: "Unified portals, digital experiences & core business systems",
    description:
      "Modernize customer-facing portals, internal workspaces, and core operational backbones into cohesive, scalable platforms.",
    serviceSlugs: ["liferay-solutions", "erp-solutions"],
  },
  {
    id: "data-intelligence",
    index: "02",
    title: "Data & Intelligence",
    tagline: "Reliable pipelines, BI systems & executive visibility",
    description:
      "Turn fragmented operational data into governed pipelines, interactive reporting, and decision-ready intelligence.",
    serviceSlugs: ["big-data-analytics"],
  },
  {
    id: "digital-engineering",
    index: "03",
    title: "Digital Engineering",
    tagline: "Mobile apps, custom software & dedicated engineering teams",
    description:
      "Design, build, and modernize web, mobile, and backend software products with strong architectural fundamentals.",
    serviceSlugs: ["mobile-application-development", "dedicated-software-development"],
  },
  {
    id: "advisory-enablement",
    index: "04",
    title: "Advisory & Enablement",
    tagline: "Technology strategy, architecture planning & team capability",
    description:
      "Align technology roadmaps with business priorities and equip teams with the skills and platforms to sustain growth.",
    serviceSlugs: ["it-strategy-consulting", "learning-and-development"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "liferay-solutions",
    title: "Liferay Solutions",
    shortTitle: "Liferay Solutions",
    categoryId: "enterprise-platforms",
    icon: "layers",
    eyebrow: "Enterprise Digital Experience",
    summary:
      "Design, implementation, and modernization of Liferay PaaS, Liferay SaaS, enterprise portals, and digital experience platforms.",
    heroHeadline: "Enterprise Portals & Digital Experience Platforms Built on Liferay.",
    overview: [
      "Organizations operating complex partner networks, customer ecosystems, or internal workforces need unified digital touchpoints that bring content, self-service workflows, and core enterprise data together reliably.",
      "Om Tech Solutions helps organizations plan, build, integrate, and evolve Liferay PaaS and Liferay SaaS environments—focusing on modular architecture, clean upgrade paths, identity integration, and polished user experiences.",
    ],
    focusTags: ["Liferay PaaS", "Liferay SaaS", "Enterprise Portals", "DXP"],
    capabilities: [
      {
        title: "Liferay PaaS Architecture & Delivery",
        description:
          "Structured implementation of cloud-hosted Liferay PaaS environments with tailored client extensions, CI/CD pipelines, and performance tuning.",
      },
      {
        title: "Liferay SaaS Enablement & Extensions",
        description:
          "Rapid adoption of Liferay SaaS using upgrade-safe headless APIs, remote apps, and low-code object models that minimize maintenance overhead.",
      },
      {
        title: "Enterprise Portal Development",
        description:
          "Customer self-service portals, B2B partner hubs, supplier ecosystems, and role-based employee intranets unified under cohesive UX standards.",
      },
      {
        title: "DXP Integration & Headless Architecture",
        description:
          "Connecting Liferay with ERP, CRM, identity providers (SSO/SAML/OIDC), search platforms, and downstream microservices via clean API contracts.",
      },
      {
        title: "Migration & Platform Modernization",
        description:
          "Assessment and phased modernization from legacy portal versions toward modern, cloud-ready Liferay architectures with reduced customization debt.",
      },
      {
        title: "UX Design Systems & Governance",
        description:
          "Reusable fragment libraries, accessible component patterns, multilingual content structures, and editorial governance workflows.",
      },
    ],
    challenges: [
      {
        title: "Fragmented Customer & Employee Touchpoints",
        description:
          "Consolidating disconnected portals, document repositories, and legacy forms into one coherent, role-aware digital experience.",
      },
      {
        title: "Heavy Legacy Customizations",
        description:
          "Untangling brittle in-core modifications that slow down upgrades and adopting upgrade-safe extension patterns instead.",
      },
      {
        title: "Complex Identity & Data Integrations",
        description:
          "Synchronizing user permissions, entitlements, and real-time operational data across enterprise systems securely.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Portal & Architecture Assessment",
        description:
          "Review current portal capabilities, content models, integrations, and upgrade constraints to align on PaaS vs. SaaS fit.",
      },
      {
        step: "02",
        title: "Experience & Extension Blueprint",
        description:
          "Define information architecture, reusable component systems, authentication flows, and decoupled extension boundaries.",
      },
      {
        step: "03",
        title: "Iterative Portal Engineering",
        description:
          "Build fragments, integrations, workflows, and API layers in structured milestones with stakeholder review cycles.",
      },
      {
        step: "04",
        title: "Hardening, Launch & Handover",
        description:
          "Validate performance, accessibility, and deployment pipelines while equipping content and technical teams for ongoing operations.",
      },
    ],
    deliverableHighlights: [
      "PaaS / SaaS architecture recommendation & blueprint",
      "Reusable Liferay fragment & theme library",
      "SSO, CRM, ERP & API integration layers",
      "Content governance & author enablement guides",
    ],
    faqs: [
      {
        question: "How do organizations decide between Liferay PaaS and Liferay SaaS?",
        answer:
          "The decision typically depends on customization depth, regulatory or hosting requirements, integration complexity, and internal operations capacity. We evaluate those trade-offs objectively during discovery before recommending an approach.",
      },
      {
        question: "Can legacy Liferay portals be modernized incrementally?",
        answer:
          "Yes. Phased modernization—separating content structure, UI fragments, and decoupled client extensions—often reduces operational risk compared with an abrupt single-cutover rewrite.",
      },
      {
        question: "Do you integrate Liferay with external identity and business systems?",
        answer:
          "Yes. Enterprise portals are designed to connect cleanly with identity providers, ERP backends, CRM platforms, document stores, and custom microservices through documented APIs.",
      },
    ],
    relatedSlugs: ["erp-solutions", "dedicated-software-development", "it-strategy-consulting"],
    featuredInExpertise: true,
    expertiseCaption: "Liferay PaaS, SaaS, enterprise portals & composable DXP architecture",
  },
  {
    slug: "big-data-analytics",
    title: "Big Data & Analytics",
    shortTitle: "Big Data & Analytics",
    categoryId: "data-intelligence",
    icon: "database",
    eyebrow: "Data Engineering & BI",
    summary:
      "End-to-end data engineering, business intelligence, data visualization, and analytics solutions built for clarity and scale.",
    heroHeadline: "Turn Distributed Enterprise Data Into Trusted Decision Intelligence.",
    overview: [
      "Organizations frequently accumulate valuable operational data across portals, ERP platforms, mobile applications, and third-party services—yet struggle to unify it into timely, trustworthy insights.",
      "Our Big Data & Analytics practice designs resilient ingestion pipelines, clean analytical data models, governance practices, and clear visualization layers so business and technical teams work from a consistent source of truth.",
    ],
    focusTags: ["Data Engineering", "Business Intelligence", "Data Visualization", "Analytics"],
    capabilities: [
      {
        title: "Data Engineering & Pipelines",
        description:
          "Batch and streaming ETL/ELT pipelines, schema evolution handling, automated data quality checks, and scalable cloud data architectures.",
      },
      {
        title: "Modern Data Warehousing & Lakehouse Design",
        description:
          "Structured analytical layers separating raw ingestion, curated transformation, and business-ready semantic models for predictable performance.",
      },
      {
        title: "Business Intelligence & Reporting",
        description:
          "KPI frameworks, executive dashboards, operational scorecards, and self-service reporting experiences designed for real business questions.",
      },
      {
        title: "Data Visualization & UX",
        description:
          "Accessible, clutter-free visual analytics that highlight anomalies, trends, and drill-down context without overwhelming decision makers.",
      },
      {
        title: "Data Governance & Quality Controls",
        description:
          "Consistent metric definitions, lineage documentation, access boundaries, and validation checks to build confidence in reported figures.",
      },
      {
        title: "Embedded & Application Analytics",
        description:
          "Integrating analytical views and operational insights directly into customer portals, SaaS platforms, and enterprise workflows.",
      },
    ],
    challenges: [
      {
        title: "Siloed Operational Systems",
        description:
          "Eliminating fragile spreadsheet exports by consolidating disparate data sources into automated, auditable pipelines.",
      },
      {
        title: "Conflicting Metrics Across Teams",
        description:
          "Establishing shared semantic definitions so leadership and department teams stop debating whose numbers are right.",
      },
      {
        title: "Slow, Hard-to-Maintain Reporting",
        description:
          "Replacing slow monolithic queries with layered, partitioned data models optimized for both cost and responsiveness.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Data Source & Decision Mapping",
        description:
          "Identify critical business questions, map upstream systems, and evaluate data completeness, freshness, and quality risks.",
      },
      {
        step: "02",
        title: "Platform & Semantic Design",
        description:
          "Design ingestion layers, transformation models, governance standards, and KPI definitions matched to workload scale.",
      },
      {
        step: "03",
        title: "Pipeline & Dashboard Delivery",
        description:
          "Build automated pipelines with validation tests alongside clear BI views verified directly with business users.",
      },
      {
        step: "04",
        title: "Monitoring & Continuous Expansion",
        description:
          "Add pipeline observability, cost monitoring, documentation, and structured workflows for onboarding new datasets.",
      },
    ],
    deliverableHighlights: [
      "Unified data platform architecture blueprint",
      "Automated ETL/ELT pipelines with quality checks",
      "Curated semantic layer & KPI dictionary",
      "Role-based BI dashboards & operational reports",
    ],
    faqs: [
      {
        question: "We are still relying heavily on spreadsheets. Where should we start?",
        answer:
          "Start with a focused inventory of the highest-impact decisions, their upstream data sources, and current manual bottlenecks. Building one reliable end-to-end slice proves value quickly before expanding platform-wide.",
      },
      {
        question: "Can analytics dashboards be embedded inside existing enterprise portals?",
        answer:
          "Yes. Analytical views can be surfaced securely inside internal portals, Liferay environments, or custom web applications with role-based access enforcement.",
      },
      {
        question: "How do you maintain data trust as pipelines grow?",
        answer:
          "Through automated schema and completeness checks, clear ownership definitions, version-controlled transformations, and observable pipeline alerts.",
      },
    ],
    relatedSlugs: ["erp-solutions", "it-strategy-consulting", "dedicated-software-development"],
    featuredInExpertise: true,
    expertiseCaption: "Governed pipelines, warehouse modeling, BI dashboards & visual analytics",
  },
  {
    slug: "erp-solutions",
    title: "Enterprise Resource Planning",
    shortTitle: "ERP Solutions",
    categoryId: "enterprise-platforms",
    icon: "workflow",
    eyebrow: "Operational Backbone",
    summary:
      "Enterprise process optimization, ERP implementation and customization, and seamless business workflow integration.",
    heroHeadline: "Streamlined ERP Systems Aligned With How Your Business Actually Operates.",
    overview: [
      "ERP platforms sit at the center of finance, procurement, inventory, HR, and operational coordination—yet misalignments between software configuration and real-world workflows often create friction and manual workarounds.",
      "Om Tech Solutions supports process optimization, ERP implementation and thoughtful customization, and clean integration with surrounding enterprise applications so operations stay connected and adaptable.",
    ],
    focusTags: ["Process Optimization", "ERP Implementation", "Customization", "Workflow Integration"],
    capabilities: [
      {
        title: "Enterprise Process Optimization",
        description:
          "Mapping current-state operational workflows to eliminate duplicate handoffs, bottlenecks, and manual reconciliation before system configuration.",
      },
      {
        title: "ERP Implementation & Configuration",
        description:
          "Structured rollout planning covering module configuration, master data readiness, role definitions, testing cycles, and phased adoption.",
      },
      {
        title: "Targeted Customization & Extensions",
        description:
          "Building domain-specific extensions where genuine business differentiation requires them—while preserving maintainability and upgrade paths.",
      },
      {
        title: "Business Workflow Integration",
        description:
          "Connecting ERP backbones with portals, CRM systems, e-commerce channels, analytics platforms, and external partner APIs.",
      },
      {
        title: "Data Migration & Cleansing Strategy",
        description:
          "Profiling legacy master data, defining validation and reconciliation rules, and running repeatable dry-run migrations prior to cutover.",
      },
      {
        title: "Change Enablement & Operational Support",
        description:
          "Role-specific training materials, SOP alignment, and structured hypercare processes to support smooth day-one adoption.",
      },
    ],
    challenges: [
      {
        title: "Manual Workarounds Around Core Systems",
        description:
          "Replacing disconnected side-spreadsheets and email approvals with structured, auditable digital workflows.",
      },
      {
        title: "Over-Customized, Fragile ERP Setups",
        description:
          "Balancing business-specific needs against standard platform capabilities so future updates remain manageable.",
      },
      {
        title: "Poor Cross-System Synchronization",
        description:
          "Ensuring orders, inventory, financial records, and customer updates flow reliably between ERP and digital channels.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Process & Gap Discovery",
        description:
          "Document current operational flows, pain points, compliance needs, and integration touchpoints across departments.",
      },
      {
        step: "02",
        title: "Solution & Integration Blueprint",
        description:
          "Define standard-vs-custom boundaries, master data governance, migration checkpoints, and API orchestration patterns.",
      },
      {
        step: "03",
        title: "Configure, Integrate & Validate",
        description:
          "Implement modules and integrations alongside rigorous scenario testing with real departmental workflows.",
      },
      {
        step: "04",
        title: "Cutover, Training & Optimization",
        description:
          "Execute rehearsed cutovers, deliver role-based enablement, and refine workflows based on post-launch feedback.",
      },
    ],
    deliverableHighlights: [
      "As-is & to-be operational workflow maps",
      "ERP configuration & extension specifications",
      "Integration architecture & reconciliation rules",
      "Migration runbooks & role-based training guides",
    ],
    faqs: [
      {
        question: "How do you avoid over-customizing an ERP implementation?",
        answer:
          "We evaluate each requirement against standard platform workflows first, clarifying whether adapting the process is simpler and safer than building custom code. When customization is justified, we isolate it cleanly.",
      },
      {
        question: "Can existing ERP systems be integrated with modern portals and mobile apps?",
        answer:
          "Yes. API-led integration layers allow portals, mobile apps, and BI systems to interact with ERP data without tightly coupling user interfaces to legacy database internals.",
      },
      {
        question: "How is master data handled during transitions?",
        answer:
          "Through early data profiling, deduplication standards, explicit ownership rules, and repeatable dry-run migration rehearsals with sign-off before go-live.",
      },
    ],
    relatedSlugs: ["big-data-analytics", "liferay-solutions", "it-strategy-consulting"],
    featuredInExpertise: true,
    expertiseCaption: "Process optimization, implementation & connected business workflows",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Development",
    categoryId: "digital-engineering",
    icon: "smartphone",
    eyebrow: "Mobile Engineering",
    summary:
      "Native Android and iOS applications, cross-platform engineering, and thoughtful modernization of legacy mobile products.",
    heroHeadline: "Resilient, Intuitive Mobile Experiences Across iOS, Android & Cross-Platform.",
    overview: [
      "Mobile applications are often the most frequent touchpoint between an organization and its customers, partners, or field teams. Performance, offline reliability, accessibility, and seamless backend integration define whether users keep returning.",
      "We engineer native Android and iOS apps as well as cross-platform mobile solutions—and help modernize aging mobile codebases with clean architecture and maintainable release pipelines.",
    ],
    focusTags: ["Android & iOS", "Cross-Platform", "App Modernization", "Enterprise Mobility"],
    capabilities: [
      {
        title: "Native Android & iOS Development",
        description:
          "Platform-native applications crafted for responsive interactions, hardware integrations, security controls, and OS design conventions.",
      },
      {
        title: "Cross-Platform Mobile Engineering",
        description:
          "Shared-codebase architectures built for teams seeking consistent product experiences and coordinated feature delivery across iOS and Android.",
      },
      {
        title: "Mobile Application Modernization",
        description:
          "Refactoring legacy mobile architectures, upgrading dependencies, improving UI responsiveness, and reducing crash-prone technical debt.",
      },
      {
        title: "Enterprise Backend & API Integration",
        description:
          "Reliable synchronization with portals, ERP systems, identity providers, push notifications, and offline-first data caching layers.",
      },
      {
        title: "UX Prototyping & Design Systems",
        description:
          "Mobile-first interaction flows, thumb-friendly navigation patterns, dark/light consistency, and reusable UI component libraries.",
      },
      {
        title: "QA, Performance & Release Pipelines",
        description:
          "Device-matrix testing, automated builds, observability instrumentation, and structured store release readiness processes.",
      },
    ],
    challenges: [
      {
        title: "Aging Mobile Codebases",
        description:
          "Modernizing slow, difficult-to-update apps without disrupting active users or rebuilding everything blindly.",
      },
      {
        title: "Inconsistent Connectivity & Field Use",
        description:
          "Designing resilient caching, conflict handling, and retry mechanisms for users operating on unstable networks.",
      },
      {
        title: "Platform Divergence & Maintenance Cost",
        description:
          "Choosing the right native vs. cross-platform strategy so engineering velocity stays sustainable across OS releases.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Product & Platform Fit",
        description:
          "Define user journeys, device requirements, offline needs, and the trade-offs between native and cross-platform approaches.",
      },
      {
        step: "02",
        title: "UX Flow & Architecture Design",
        description:
          "Prototype key screens, specify state management and API contracts, and align security and telemetry requirements.",
      },
      {
        step: "03",
        title: "Iterative Engineering & Testing",
        description:
          "Deliver testable builds regularly across target devices with continuous UI refinement and integration verification.",
      },
      {
        step: "04",
        title: "Release Readiness & Evolution",
        description:
          "Prepare CI/CD release workflows, diagnostics, and maintainable roadmaps for future OS and feature updates.",
      },
    ],
    deliverableHighlights: [
      "Platform architecture & technology selection memo",
      "Interactive mobile UX flows & component library",
      "Production-ready iOS & Android application code",
      "Automated build, QA & release documentation",
    ],
    faqs: [
      {
        question: "How should we choose between native and cross-platform development?",
        answer:
          "Native fits applications requiring deep OS-specific hardware capabilities or specialized graphics performance. Cross-platform works well for shared business logic and synchronized delivery across iOS and Android. We evaluate each case individually.",
      },
      {
        question: "Can you modernize an existing mobile app without taking it offline?",
        answer:
          "Yes. Incremental modernization strategies—stabilizing critical flows, updating architecture module by module, and improving API contracts—allow smoother transitions for existing users.",
      },
      {
        question: "Do mobile apps connect securely to enterprise SSO and ERP systems?",
        answer:
          "Yes. We design mobile authentication using standard protocols such as OAuth 2.0 / OIDC with secure token storage and well-defined API gateway boundaries.",
      },
    ],
    relatedSlugs: ["dedicated-software-development", "liferay-solutions", "it-strategy-consulting"],
    featuredInExpertise: true,
    expertiseCaption: "Native iOS & Android, cross-platform apps & legacy modernization",
  },
  {
    slug: "learning-and-development",
    title: "Learning & Development",
    shortTitle: "Learning & Development",
    categoryId: "advisory-enablement",
    icon: "graduation-cap",
    eyebrow: "Capability Enablement",
    summary:
      "Corporate learning solutions, digital learning platforms, and practical technical training and enablement programs.",
    heroHeadline: "Equip Teams With the Platforms and Technical Skills to Sustain Transformation.",
    overview: [
      "New enterprise platforms and engineering practices deliver lasting value only when the people operating them feel confident and capable. Technology investments stall when enablement is treated as an afterthought.",
      "Om Tech Solutions supports organizations with structured corporate learning solutions, digital learning platform implementations, and tailored technical enablement tracks aligned with real architectural and operational goals.",
    ],
    focusTags: ["Corporate Learning", "Learning Platforms", "Technical Training", "Enablement"],
    capabilities: [
      {
        title: "Corporate Learning Solutions",
        description:
          "Role-based learning journeys designed around actual team responsibilities—from onboarding engineers to enabling business platform authors.",
      },
      {
        title: "Digital Learning Platforms",
        description:
          "Planning, integrating, and customizing enterprise learning portals and LMS environments connected with SSO and internal directories.",
      },
      {
        title: "Technical Training & Workshops",
        description:
          "Hands-on enablement sessions covering modern web/mobile engineering, enterprise portal workflows, data literacy, and engineering practices.",
      },
      {
        title: "Architecture & Codebase Onboarding",
        description:
          "Structured knowledge-transfer programs helping internal teams take confident ownership of newly delivered platforms and services.",
      },
      {
        title: "Curriculum & Documentation Frameworks",
        description:
          "Maintainable learning materials, architecture decision guides, and playbooks that remain useful well beyond initial launch.",
      },
      {
        title: "Progress Visibility & Enablement Tracking",
        description:
          "Structured competency checklists and learning analytics frameworks to help leaders identify where additional support is helpful.",
      },
    ],
    challenges: [
      {
        title: "Low Adoption After Platform Launches",
        description:
          "Closing the gap between software deployment and confident day-to-day usage across distributed roles.",
      },
      {
        title: "Knowledge Concentrated in Few Individuals",
        description:
          "Capturing critical architectural context in accessible documentation and practical workshops to reduce single-point risk.",
      },
      {
        title: "Disconnected Generic Training",
        description:
          "Replacing one-size-fits-all courses with focused enablement grounded in an organization's actual stack and workflows.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Capability & Audience Mapping",
        description:
          "Assess team roles, current familiarity, platform workflows, and priority capability gaps.",
      },
      {
        step: "02",
        title: "Curriculum & Platform Blueprint",
        description:
          "Design modular learning paths, hands-on lab exercises, and platform integrations tailored to business context.",
      },
      {
        step: "03",
        title: "Delivery & Hands-On Enablement",
        description:
          "Run interactive sessions, publish curated resources, and align learning modules with real system scenarios.",
      },
      {
        step: "04",
        title: "Reinforcement & Ownership",
        description:
          "Hand over editable playbooks and governance guides so internal teams can refresh materials as systems evolve.",
      },
    ],
    deliverableHighlights: [
      "Role-based learning matrix & curriculum outline",
      "Configured learning portal & SSO integrations",
      "Hands-on technical enablement materials",
      "Editable engineering & user playbooks",
    ],
    faqs: [
      {
        question: "Can technical enablement be tailored to our existing codebase and tools?",
        answer:
          "Yes. Enablement is most effective when anchored in the exact architecture, repositories, workflows, and terminology your teams encounter every day.",
      },
      {
        question: "Do you build custom learning portals or integrate existing platforms?",
        answer:
          "Both approaches are supported depending on organizational requirements—whether configuring an enterprise LMS/portal experience or building tailored internal enablement hubs.",
      },
      {
        question: "How does Learning & Development pair with software delivery?",
        answer:
          "Running enablement in parallel with delivery ensures internal teams understand design decisions early and transition smoothly into ownership after launch.",
      },
    ],
    relatedSlugs: ["it-strategy-consulting", "liferay-solutions", "dedicated-software-development"],
  },
  {
    slug: "it-strategy-consulting",
    title: "IT Strategy & Consulting",
    shortTitle: "IT Strategy & Consulting",
    categoryId: "advisory-enablement",
    icon: "compass",
    eyebrow: "Technology Advisory",
    summary:
      "Pragmatic technology consulting, digital transformation strategy, and enterprise IT architecture and planning.",
    heroHeadline: "Clear Technology Direction Grounded in Business Reality.",
    overview: [
      "High-stakes technology decisions—modernizing legacy systems, selecting enterprise platforms, restructuring data foundations, or sequencing multi-quarter roadmaps—carry lasting financial and operational consequences.",
      "Our IT Strategy & Consulting practice helps leaders evaluate options objectively, surface hidden architectural risks, and build actionable, vendor-neutral roadmaps tailored to organizational priorities.",
    ],
    focusTags: ["Technology Consulting", "Digital Transformation", "IT Architecture", "Planning"],
    capabilities: [
      {
        title: "Digital Transformation Strategy",
        description:
          "Translating business priorities into phased digital initiatives with realistic dependencies, governance, and sequencing.",
      },
      {
        title: "Enterprise IT Architecture & Planning",
        description:
          "Designing cohesive reference architectures across applications, APIs, data platforms, identity, and cloud infrastructure.",
      },
      {
        title: "Technology & Platform Evaluation",
        description:
          "Objective build-vs-buy assessments, RFP technical framing, and structured comparisons focused on total cost of ownership and fit.",
      },
      {
        title: "Application Portfolio Assessment",
        description:
          "Reviewing existing systems to identify modernization candidates, integration bottlenecks, redundancy, and risk concentrations.",
      },
      {
        title: "Delivery Governance & Operating Models",
        description:
          "Establishing engineering standards, architecture review practices, and collaboration cadences between product and IT teams.",
      },
      {
        title: "Discovery & Readiness Sprints",
        description:
          "Time-boxed technical discovery producing clear architecture blueprints, scope estimates, and prioritized execution backlogs.",
      },
    ],
    challenges: [
      {
        title: "Disconnected Technology Investments",
        description:
          "Bringing fragmented point solutions under a shared architectural direction that improves interoperability.",
      },
      {
        title: "Uncertainty Around Modernization Risk",
        description:
          "Breaking ambitious transformation goals into lower-risk, independently valuable delivery milestones.",
      },
      {
        title: "Misalignment Between Business & IT",
        description:
          "Creating shared visibility into priorities, trade-offs, technical debt, and capacity constraints.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Diagnostic Alignment",
        description:
          "Interview business and engineering stakeholders to examine current capabilities, friction points, and strategic priorities.",
      },
      {
        step: "02",
        title: "Options & Trade-Off Analysis",
        description:
          "Evaluate architectural paths honestly—documenting strengths, risks, dependencies, and organizational readiness factors.",
      },
      {
        step: "03",
        title: "Roadmap & Blueprint Definition",
        description:
          "Deliver a sequenced transformation roadmap, target architecture views, and governance guardrails.",
      },
      {
        step: "04",
        title: "Execution Advisory",
        description:
          "Support leadership with architecture reviews and milestone checks as engineering initiatives move into delivery.",
      },
    ],
    deliverableHighlights: [
      "Current-state landscape & risk assessment",
      "Target enterprise reference architecture",
      "Phased transformation & modernization roadmap",
      "Build-vs-buy & platform evaluation criteria",
    ],
    faqs: [
      {
        question: "Can we engage for architecture advisory without committing to full implementation?",
        answer:
          "Yes. Many organizations begin with a focused discovery or architecture assessment to gain clarity before deciding how to resource implementation internally or externally.",
      },
      {
        question: "Are your technology recommendations tied to a single vendor?",
        answer:
          "No. While we bring deep capability in areas like Liferay, analytics, ERP, and modern custom engineering, recommendations are framed around organizational fit, maintainability, and long-term flexibility.",
      },
      {
        question: "What does a typical discovery output include?",
        answer:
          "Clear current-state diagrams, prioritized business and technical requirements, target architecture options with trade-offs, identified risks, and a phased execution plan.",
      },
    ],
    relatedSlugs: ["liferay-solutions", "big-data-analytics", "erp-solutions"],
  },
  {
    slug: "dedicated-software-development",
    title: "Dedicated Software Development",
    shortTitle: "Custom Software",
    categoryId: "digital-engineering",
    icon: "code",
    eyebrow: "Custom Software Engineering",
    summary:
      "Custom software engineering, dedicated development teams, and ongoing application development and maintenance.",
    heroHeadline: "Dedicated Software Engineering Built for Long-Term Velocity and Quality.",
    overview: [
      "Off-the-shelf software handles common workflows well, but differentiating products, specialized operations, and complex system integrations often call for purpose-built engineering.",
      "Om Tech Solutions delivers custom software engineering through structured, collaborative dedicated teams—covering architecture, full-stack development, API ecosystems, quality engineering, and long-term application stewardship.",
    ],
    focusTags: ["Custom Engineering", "Dedicated Teams", "Full-Stack", "App Maintenance"],
    capabilities: [
      {
        title: "Custom Web & Platform Engineering",
        description:
          "Full-stack applications built with modern TypeScript, React, Next.js, and scalable backend architectures tailored to domain requirements.",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Cohesive, cross-functional engineering squads integrating directly with your product managers, workflows, repositories, and release cadence.",
      },
      {
        title: "API & Microservices Architecture",
        description:
          "Well-documented REST/GraphQL/event-driven integration layers connecting enterprise platforms, mobile apps, and third-party ecosystems.",
      },
      {
        title: "Application Modernization & Refactoring",
        description:
          "Incremental decomposition of monolithic systems, dependency upgrades, performance optimization, and automated test coverage expansion.",
      },
      {
        title: "Quality Engineering & Automation",
        description:
          "Unit, integration, and end-to-end testing strategies embedded inside CI/CD workflows to keep releases predictable.",
      },
      {
        title: "Ongoing Maintenance & Evolution",
        description:
          "Proactive dependency management, defect resolution, performance tuning, and continuous feature enhancements for critical applications.",
      },
    ],
    challenges: [
      {
        title: "Engineering Capacity Bottlenecks",
        description:
          "Extending internal teams with structured engineers who follow shared coding standards and transparent sprint practices.",
      },
      {
        title: "Accumulated Technical Debt",
        description:
          "Stabilizing brittle applications through clear modular boundaries, automated tests, and incremental refactoring.",
      },
      {
        title: "Fragile Integrations & Handoffs",
        description:
          "Building explicit API contracts, observability, and documentation so systems remain reliable under changing loads.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Scope & Team Alignment",
        description:
          "Align on domain context, architecture standards, tooling, communication cadence, and definition of done.",
      },
      {
        step: "02",
        title: "Foundation & Architecture Setup",
        description:
          "Establish repository structure, CI/CD checks, environment parity, API contracts, and UI component foundations.",
      },
      {
        step: "03",
        title: "Iterative Product Engineering",
        description:
          "Deliver production-grade increments with code reviews, automated testing, and transparent progress demos.",
      },
      {
        step: "04",
        title: "Stewardship & Knowledge Transfer",
        description:
          "Maintain operational clarity through runbooks, architectural decision records, and collaborative handover.",
      },
    ],
    deliverableHighlights: [
      "Clean, modular, documented source codebases",
      "CI/CD & automated quality check pipelines",
      "API specifications & architecture decision records",
      "Collaborative sprint reporting & enablement",
    ],
    faqs: [
      {
        question: "How do dedicated development teams collaborate with internal engineers?",
        answer:
          "Teams integrate directly into your preferred project tools, version-control workflows, review standards, and communication cadences so collaboration feels unified rather than siloed.",
      },
      {
        question: "Can you take over maintenance and enhancement of an existing application?",
        answer:
          "Yes. We begin with a structured codebase and architecture audit to map dependencies, risks, and quick stability wins before establishing an ongoing maintenance cadence.",
      },
      {
        question: "How do you ensure code quality and maintainability over time?",
        answer:
          "Through TypeScript or strongly typed contracts where appropriate, peer code reviews, automated testing layers, linting gates, and clear documentation of architectural trade-offs.",
      },
    ],
    relatedSlugs: ["mobile-application-development", "liferay-solutions", "big-data-analytics"],
    featuredInExpertise: true,
    expertiseCaption: "Full-stack platforms, API ecosystems, dedicated teams & modernization",
  },
];

export const EXPERTISE_SERVICES = SERVICES.filter((s) => s.featuredInExpertise);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(categoryId: ServiceCategoryId): ServiceItem[] {
  return SERVICES.filter((s) => s.categoryId === categoryId);
}

export function getCategoryById(id: ServiceCategoryId): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.id === id);
}
