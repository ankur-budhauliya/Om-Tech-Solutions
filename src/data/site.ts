export const SITE = {
  name: "Om Tech Solutions",
  tagline: "Engineering Digital Excellence. Empowering Business Growth.",
  description:
    "Om Tech Solutions is a technology solutions and IT consulting company helping organizations design, build, and modernize scalable digital platforms, data systems, and enterprise software.",
  url: "https://omtechsolutions.example",
  copyrightHolder: "Om Tech Solutions",
  // Editable placeholders — replace with verified company information before launch.
  contact: {
    email: "contact@your-domain.com",
    phone: "+[Country Code] [Phone Number]",
    location: "[City, Country — Office Location Placeholder]",
    hours: "[Business Hours Placeholder, e.g., Mon–Fri, 9:00 AM–6:00 PM]",
    note: "Placeholder contact details — update src/data/site.ts with verified business information.",
  },
  social: [
    { label: "LinkedIn", href: "#linkedin-placeholder", placeholder: true },
    { label: "X / Twitter", href: "#x-placeholder", placeholder: true },
    { label: "GitHub", href: "#github-placeholder", placeholder: true },
    { label: "YouTube", href: "#youtube-placeholder", placeholder: true },
  ],
} as const;

export const PRIMARY_NAV = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
] as const;

export interface ApproachStage {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    index: "01",
    title: "Discover",
    subtitle: "Context & Alignment",
    description:
      "We map business goals, existing systems, operational bottlenecks, and stakeholder expectations so technical work begins with shared clarity.",
    deliverables: ["Stakeholder workshops", "System & landscape audit", "Constraint mapping"],
  },
  {
    index: "02",
    title: "Strategize",
    subtitle: "Architecture & Roadmap",
    description:
      "We translate findings into a pragmatic target architecture, delivery sequence, risk register, and measurable technical milestones.",
    deliverables: ["Target architecture blueprint", "Phased delivery roadmap", "Integration & data plan"],
  },
  {
    index: "03",
    title: "Build",
    subtitle: "Iterative Engineering",
    description:
      "Multidisciplinary teams engineer modular, well-tested software in transparent increments with continuous review and architectural oversight.",
    deliverables: ["Incremental releases", "Automated quality checks", "Design & code reviews"],
  },
  {
    index: "04",
    title: "Deliver",
    subtitle: "Launch & Enablement",
    description:
      "We prepare production environments, migration paths, observability, and team handoff so transitions happen smoothly without disruption.",
    deliverables: ["Production readiness", "Documentation & runbooks", "Knowledge transfer"],
  },
  {
    index: "05",
    title: "Evolve",
    subtitle: "Continuous Improvement",
    description:
      "Post-launch, we help optimize performance, address emerging business requirements, and strengthen long-term platform resilience.",
    deliverables: ["Performance tuning", "Feature evolution", "Advisory & lifecycle support"],
  },
];

export interface Differentiator {
  index: string;
  title: string;
  description: string;
}

export const DIFFERENTIATORS: Differentiator[] = [
  {
    index: "01",
    title: "Architecture-First Thinking",
    description:
      "Decisions are grounded in maintainability, security, and scalability from day one—reducing costly rework as business requirements expand.",
  },
  {
    index: "02",
    title: "Integrated Platform & Engineering Depth",
    description:
      "Enterprise portals, analytics pipelines, ERP workflows, and custom applications are designed to interoperate as one cohesive ecosystem.",
  },
  {
    index: "03",
    title: "Transparent, Collaborative Delivery",
    description:
      "Clear milestones, direct engineering communication, and documented trade-offs keep leadership and product teams aligned throughout execution.",
  },
  {
    index: "04",
    title: "Pragmatic Modernization",
    description:
      "Rather than chasing hype or unnecessary rewrites, we recommend incremental paths that respect existing investments and operational continuity.",
  },
  {
    index: "05",
    title: "Built for Knowledge Continuity",
    description:
      "Clean documentation, structured enablement, and maintainable code standards empower internal teams to operate and grow with confidence.",
  },
  {
    index: "06",
    title: "Flexible Engagement Structure",
    description:
      "Engagements adapt to organizational needs—from focused advisory sprints to dedicated engineering teams embedded alongside internal stakeholders.",
  },
];

export const COMPANY_VALUES = [
  {
    title: "Clarity Over Complexity",
    description:
      "Enterprise systems are inherently intricate. Our role is to simplify decisions, surface trade-offs honestly, and design structures teams can understand and evolve.",
  },
  {
    title: "Engineering Discipline",
    description:
      "We care deeply about fundamentals—clean boundaries, explicit data contracts, accessible interfaces, automated testing, and reliable operational practices.",
  },
  {
    title: "Accountable Partnership",
    description:
      "We measure success by whether a solution solves the underlying business problem sustainably, not merely by lines of code shipped or hours logged.",
  },
  {
    title: "Continuous Learning",
    description:
      "Technology shifts quickly. We evaluate emerging tools critically, adopt what adds measurable value, and invest in upskilling the teams we support.",
  },
] as const;

export const TECH_PHILOSOPHY = [
  {
    principle: "Modular by Design",
    detail:
      "Loosely coupled services, clear domain boundaries, and standardized APIs allow organizations to replace or scale individual capabilities without destabilizing the whole platform.",
  },
  {
    principle: "Data as a Reliable Asset",
    detail:
      "Operational portals, ERP workflows, and analytics pipelines depend on consistent definitions, lineage, and governance so decisions rest on trustworthy information.",
  },
  {
    principle: "Human-Centered Enterprise UX",
    detail:
      "Internal enterprise software deserves the same clarity, speed, and accessibility as consumer products—reducing friction and accelerating everyday adoption.",
  },
  {
    principle: "Security & Resilience Built In",
    detail:
      "Authentication boundaries, least-privilege access, observability, and recovery considerations are treated as core architectural inputs rather than late-stage patches.",
  },
] as const;
