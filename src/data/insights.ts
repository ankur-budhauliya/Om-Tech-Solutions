export type InsightCategory =
  | "Enterprise Platforms"
  | "Data & Analytics"
  | "Software Engineering"
  | "IT Strategy";

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  category: InsightCategory;
  title: string;
  excerpt: string;
  readTime: string;
  label: string;
  featured?: boolean;
  keyTakeaways: string[];
  sections: InsightSection[];
  relatedServiceSlug: string;
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "Enterprise Platforms",
  "Data & Analytics",
  "Software Engineering",
  "IT Strategy",
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "liferay-paas-vs-saas-architecture-guide",
    category: "Enterprise Platforms",
    title: "Evaluating Liferay PaaS vs. SaaS: An Architectural Decision Framework",
    excerpt:
      "A practical look at customization boundaries, upgrade velocity, compliance considerations, and integration patterns when selecting a modern Liferay deployment model.",
    readTime: "7 min read",
    label: "Editorial Perspective",
    featured: true,
    relatedServiceSlug: "liferay-solutions",
    keyTakeaways: [
      "Start with upgrade-safe extension boundaries before debating hosting models.",
      "Liferay SaaS favors operational simplicity when custom logic lives cleanly in external microservices and client extensions.",
      "Liferay PaaS suits organizations needing deeper infrastructure control, specialized runtime configurations, or phased legacy migrations.",
    ],
    sections: [
      {
        heading: "Moving Beyond Hosting Preferences",
        paragraphs: [
          "Selecting between Liferay PaaS and Liferay SaaS is rarely just an infrastructure decision. It shapes how engineering teams build extensions, how quickly organizations adopt platform releases, and where long-term operational responsibility lives.",
          "Before comparing feature checklists, teams benefit from auditing how much truly unique backend logic belongs inside the portal versus inside surrounding domain services.",
        ],
      },
      {
        heading: "Four Dimensions to Evaluate Early",
        paragraphs: [
          "Structured architecture reviews keep the choice grounded in operational reality:",
        ],
        bullets: [
          "Extension model: Can custom workflows rely on headless APIs, remote apps, and object models, or do they require deeper runtime hooks?",
          "Governance & compliance: Are there data residency, private networking, or custom deployment controls mandated internally?",
          "Internal operations maturity: Does your team want vendor-managed platform operations or fine-grained container-level control?",
          "Migration horizon: Are you building a greenfield portal or transitioning legacy modules with entrenched customizations?",
        ],
      },
      {
        heading: "Designing for Upgrade Resilience Either Way",
        paragraphs: [
          "Regardless of deployment model, treating the core DXP as a clean orchestration and experience layer—while isolating custom business logic behind documented APIs—protects future upgrade agility and simplifies onboarding for new engineers.",
        ],
      },
    ],
  },
  {
    slug: "building-trust-in-enterprise-analytics",
    category: "Data & Analytics",
    title: "Why Enterprise BI Initiatives Stall—and How Semantic Clarity Fixes Them",
    excerpt:
      "Dashboards rarely fail because of chart styling. They lose trust when upstream pipelines lack shared metric definitions, ownership, and automated quality checks.",
    readTime: "5 min read",
    label: "Technical Guide",
    relatedServiceSlug: "big-data-analytics",
    keyTakeaways: [
      "Metric ambiguity erodes executive confidence faster than missing visualizations.",
      "Separating raw, curated, and semantic data layers simplifies maintenance and auditing.",
      "Automated pipeline checks catch upstream schema drift before reports reach stakeholders.",
    ],
    sections: [
      {
        heading: "The Symptom vs. The Structural Cause",
        paragraphs: [
          "When two departments bring conflicting numbers to the same leadership review, the instinct is often to rebuild the dashboard. In practice, the mismatch usually originates upstream: duplicated SQL logic, inconsistent filtering rules, or unmonitored manual exports.",
        ],
      },
      {
        heading: "Anchoring BI in a Shared Semantic Layer",
        paragraphs: [
          "A curated semantic layer captures core business definitions once—in version control, alongside clear data owners and documentation. Visualization tools become lightweight presentation layers reading consistent logic rather than duplicating rules across dozens of workbooks.",
        ],
        bullets: [
          "Document grain, refresh cadence, and exclusion rules for every executive metric.",
          "Introduce automated freshness, null-rate, and uniqueness assertions inside CI/CD data pipelines.",
          "Expose lineage metadata so analysts can trace figures back to source systems quickly.",
        ],
      },
    ],
  },
  {
    slug: "incremental-erp-workflow-modernization",
    category: "Enterprise Platforms",
    title: "Integrating Modern Portals With ERP Backbones Without Brittle Coupling",
    excerpt:
      "Patterns for decoupling customer-facing web and mobile experiences from core ERP internals using API orchestration, caching, and clear reconciliation boundaries.",
    readTime: "6 min read",
    label: "Architecture Note",
    relatedServiceSlug: "erp-solutions",
    keyTakeaways: [
      "Avoid exposing raw ERP schemas directly to user-facing portals or mobile apps.",
      "Use asynchronous queues for resilient writes when downstream systems experience latency.",
      "Define explicit reconciliation rules so business teams can resolve exceptions cleanly.",
    ],
    sections: [
      {
        heading: "Protecting the Core While Accelerating Digital Channels",
        paragraphs: [
          "Customer portals and mobile apps evolve on short iteration cycles, while ERP systems prioritize transactional integrity and predictable release windows. Connecting them directly creates fragile dependencies that slow down both sides.",
        ],
      },
      {
        heading: "Establishing an Anti-Corruption Integration Layer",
        paragraphs: [
          "An API-led integration layer translates domain concepts into stable contracts for frontend channels. Read-heavy views can leverage controlled caching, while critical state transitions incorporate idempotency keys and clear exception workflows for operations teams.",
        ],
      },
    ],
  },
  {
    slug: "native-vs-cross-platform-mobile-strategy",
    category: "Software Engineering",
    title: "Choosing Between Native and Cross-Platform Mobile Engineering",
    excerpt:
      "A pragmatic framework weighing UX expectations, device APIs, team structure, and long-term maintenance cost before kicking off mobile development.",
    readTime: "5 min read",
    label: "Engineering Perspective",
    relatedServiceSlug: "mobile-application-development",
    keyTakeaways: [
      "Neither native nor cross-platform is universally superior; match the stack to product constraints.",
      "Offline reliability, security posture, and release tooling often matter more than raw UI framework debates.",
      "Re-evaluate existing team skills and long-term hiring reality early in discovery.",
    ],
    sections: [
      {
        heading: "Focus on Product Constraints First",
        paragraphs: [
          "Modern cross-platform toolkits cover a wide range of enterprise and consumer workflows cleanly, while native iOS and Android development remains ideal for deeply hardware-integrated, latency-sensitive, or OS-first applications.",
        ],
        bullets: [
          "Evaluate specialized hardware usage (Bluetooth peripherals, background telemetry, custom camera pipelines).",
          "Assess whether a shared engineering team accelerates coordinated iOS and Android releases.",
          "Plan explicitly for OS upgrade cycles, offline sync, and automated device testing.",
        ],
      },
    ],
  },
  {
    slug: "pragmatic-digital-transformation-roadmaps",
    category: "IT Strategy",
    title: "Structuring Pragmatic Modernization Roadmaps That Deliver Early Value",
    excerpt:
      "How breaking ambitious multi-year transformation programs into independent, well-sequenced slices reduces delivery risk and sustains stakeholder alignment.",
    readTime: "6 min read",
    label: "Advisory Brief",
    relatedServiceSlug: "it-strategy-consulting",
    keyTakeaways: [
      "Multi-year 'big bang' rewrites concentrate operational risk until the very end.",
      "Thin vertical slices validate architecture, integrations, and team workflows early.",
      "Architectural decision records preserve context long after initial planning workshops end.",
    ],
    sections: [
      {
        heading: "Sequencing for Learning and Momentum",
        paragraphs: [
          "Effective IT roadmaps prioritize clarity over exhaustive multi-year certainty. Each phase should resolve a concrete operational bottleneck, validate key architectural assumptions, and leave behind maintainable assets that stand on their own.",
        ],
      },
      {
        heading: "Making Trade-Offs Visible",
        paragraphs: [
          "Documenting why one path was chosen—alongside alternatives considered and risks accepted—helps engineering and executive stakeholders maintain trust as priorities naturally evolve.",
        ],
      },
    ],
  },
  {
    slug: "sustainable-dedicated-engineering-teams",
    category: "Software Engineering",
    title: "Setting Up Dedicated Software Teams for Long-Term Ownership",
    excerpt:
      "Operational habits—from repository hygiene to architecture decision records—that keep custom software maintainable and easy to transition.",
    readTime: "4 min read",
    label: "Delivery Playbook",
    relatedServiceSlug: "dedicated-software-development",
    keyTakeaways: [
      "Shared definitions of done prevent quality drift across distributed contributors.",
      "Continuous documentation and automated checks eliminate fragile tribal knowledge.",
      "Direct product-to-engineering communication speeds up feedback cycles and reduces rework.",
    ],
    sections: [
      {
        heading: "Engineering Collaboration Beyond Ticket Throughput",
        paragraphs: [
          "High-performing dedicated teams operate as true extensions of an organization's product and architecture culture—contributing thoughtful trade-off discussions, proactive test coverage, and transparent risk escalation rather than passively completing specifications.",
        ],
      },
    ],
  },
];
