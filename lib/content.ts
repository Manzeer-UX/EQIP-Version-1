/**
 * All homepage copy.
 * Narrative: Capture → Connect → Understand → Test → Validate → Evolve, anchored on
 * "Your business has an ontology. EQIP brings it to life."
 * `*word*` marks words rendered in the blue accent colour inside headlines.
 * ` ` (non-breaking space) keeps the last two words of a headline together.
 * `\n` starts a new line in a headline; each line stays on one row where the screen is wide enough.
 */

export type Link = { label: string; href: string };

// Links to this hash open the "Request a Demo" dialog (components/DemoDialog.tsx).
export const DEMO_HASH = "#request-demo";

export const nav = {
  brand: "EQIP",
  links: [
    { label: "How It Works", href: "#what-we-see" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "AI Agents", href: "#agents" },
    { label: "Use Cases", href: "#where-it-matters" },
    { label: "Evidence", href: "#evidence" },
    { label: "About EQIP", href: "#about" },
  ] satisfies Link[],
  cta: { label: "Talk to an Expert", href: DEMO_HASH } satisfies Link,
};

export const site = {
  name: "EQIP",
  url: "https://eqip-version-1.vercel.app",
  title: "EQIP | Business and software ecosystem intelligence",
  description:
    "EQIP captures the knowledge scattered across your organisation, connects it into a clear model of how your business works, and uses that understanding to test and validate your software, workflows and integrations.",
  // Short line used in the mobile menu.
  descriptor: "Business & software ecosystem intelligence",
};

export const hero = {
  title: "Your business has an *ontology.* EQIP brings it to life.",
  body: "Your organisation’s knowledge is scattered across systems, code, processes, documents and people. EQIP captures it, connects it into a clear model of how your business works, and uses that understanding to test and validate your software, workflows and integrations.",
  primary: { label: "Talk to an Expert", href: DEMO_HASH } satisfies Link,
  secondary: { label: "See How EQIP Works", href: "#what-we-see" } satisfies Link,
};

// Scrolling keyword band between the AI agents and the use cases.
export const keywords = [
  "Knowledge Graph",
  "Zero Trust Authentication",
  "Predictive Quality Intelligence",
  "ML Monitoring",
  "Model Result Verification",
  "Cognitive Analysis",
];

export const problem = {
  eyebrow: "The problem",
  // Picks up the hero line ("Your business has an ontology…") and sets up the question that follows.
  title: "That ontology exists.\nMost of it is *undocumented.*",
  body: "It lives in applications that have outlived their original teams, in systems connected in ways no diagram captures, and in business rules buried in code, processes and people’s memory.",
  bridge: "Hidden knowledge is manageable - until a transformation, migration, acquisition or rapid release asks a simple question:",
  question: "What will this change affect?",
  answerLead: "For too many organisations, the honest answer is:",
  answer: "we do not know yet.",
};

export const visible = {
  eyebrow: "How EQIP works",
  title: "From scattered knowledge\nto *connected intelligence.*",
  // Opens by answering "we do not know yet." from the question above.
  body: "EQIP changes that answer. It captures the knowledge spread across your tools, repositories, documents and teams, and connects it into one model of your business ontology: the concepts, rules, processes, systems and relationships that define how you operate.",
  body2: "With that model in place, EQIP tests and validates with real business context, so teams can see what a change will touch before they make it.",
  pillars: [
    {
      title: "Capture what your business knows",
      text: "Draw out the knowledge held in code, requirements, tools, workflows, test data and the people who built them.",
    },
    {
      title: "Connect how everything fits",
      text: "Link systems, business rules, processes and dependencies into one structured view of how your organisation operates.",
    },
    {
      title: "Validate what changes",
      text: "Use that context to decide what to test, how deeply and in what order, across applications, workflows and integrations.",
    },
    {
      title: "Evolve without blind spots",
      text: "Make modernisation, release and investment decisions with a living view of how your business and software actually work.",
    },
  ],
};

export const capabilities = {
  eyebrow: "The capabilities behind EQIP",
  title: "Eleven capabilities.\n*Working as one system.*",
  body: "Together they take your organisation from capture and connection to understanding, testing, validation and continuous improvement. What one capability learns, the others build on.",
  // Grouped under the four outcomes from "How EQIP works".
  groups: [
    {
      label: "Capture what your business knows",
      items: [
        {
          title: "Software Intelligence Fabric",
          text: "A continuously connected intelligence layer that brings together code, data, requirements, business logic, dependencies, tests and operational insights.",
        },
        {
          title: "Digital Archaeology",
          text: "Reconstructing undocumented business logic, system dependencies and hidden workflows embedded in legacy software.",
        },
        {
          title: "Application Behavior Intelligence",
          text: "Understand application workflows, dependencies and behavioural patterns to create context-aware test scenarios.",
        },
        {
          title: "Software Due Diligence Engine",
          text: "Understand the real condition, complexity and risk of an application before acquiring, migrating or investing in it.",
        },
      ],
    },
    {
      label: "Connect how everything fits",
      items: [
        {
          title: "Engineering Memory Graph",
          text: "A connected knowledge structure that preserves the reasoning, decisions, dependencies, defects and evolution history of software.",
        },
        {
          title: "Quality Knowledge Graph",
          text: "Connect requirements, application components, test cases, defects, dependencies and historical execution data into a contextual quality intelligence layer.",
        },
      ],
    },
    {
      label: "Validate what changes",
      items: [
        {
          title: "Multi-Agent Quality Orchestration Framework",
          text: "Specialised AI agents collaborate to interpret requirements, generate tests, execute scenarios, analyse failures and produce quality insights.",
        },
        {
          title: "Generative Test Synthesis",
          text: "Automatically create relevant test scenarios, test cases, test data and validation scripts by understanding an application’s requirements, source code, business logic, architecture and historical behaviour.",
        },
        {
          title: "Risk-Weighted Test Orchestration",
          text: "Intelligently deciding what to test, how deeply to test it, and in what order, based on the risk associated with each change or component.",
        },
      ],
    },
    {
      label: "Evolve without blind spots",
      items: [
        {
          title: "Closed-Loop Engineering Intelligence",
          text: "Creating a continuous feedback loop between development, testing, production behaviour, defects and future improvements.",
        },
        {
          title: "Bridge Legacy and Modern Technology",
          text: "Understand, analyse, test and validate applications built across different generations of technology.",
        },
      ],
    },
  ],
};

export const agents = {
  eyebrow: "Core intelligence modules",
  title: "20 AI Agents, *One Platform.*",
  body: "Purpose-built agents that share the same connected understanding of your ecosystem and collaborate across the testing lifecycle, from requirements to production.",
  modules: [
    {
      stage: "Requirement analysis",
      title: "Discovery & Risk Intelligence",
      agents: ["Requirement Intelligence Agent", "Domain Risk Simulation Agent", "Change Impact Intelligence Agent"],
    },
    {
      stage: "Test planning",
      title: "Test Engineering",
      agents: [
        "Test Case Co-Designer Agent",
        "Exploratory Testing Assistant Agent",
        "Test Data Intelligence Agent",
        "Locator Intelligence Agent",
        "Automation Script Generation Agent",
        "Self-Healing & Stability Advisor Agent",
      ],
    },
    {
      stage: "Test execution",
      title: "Execution Intelligence",
      agents: ["Test Predictive Advisor Agent", "Execution Orchestrator Agent", "Environment Intelligence Agent"],
    },
    {
      stage: "Test execution",
      title: "Security, Performance & UX",
      agents: ["Security Intelligence Agent", "Performance & Scalability Agent", "Accessibility & UX Agent"],
    },
    {
      stage: "Defect reporting & release decision",
      title: "Decision & Intelligence",
      agents: ["Failure Intelligence Agent", "Test Report Intelligence Agent", "Insights & Trend Intelligence Agent"],
    },
    {
      stage: "Observability",
      title: "Production Intelligence",
      agents: ["Observability Correlation Agent", "Continuous Learning Agent"],
    },
  ],
};

export const matters = {
  eyebrow: "Where EQIP delivers value",
  title: "Where enterprises put EQIP to *work.*",
  cases: [
    {
      title: "Modernisation and migration",
      text: "Move from legacy platforms without leaving critical business logic behind.",
    },
    {
      title: "Enterprise change",
      text: "Understand the likely impact of a change before it reaches customers, operations, or compliance teams.",
    },
    {
      title: "AI-generated and AI-assisted software",
      text: "As software is created faster, maintain an independent view of whether it behaves as intended.",
    },
    {
      title: "Technology due diligence",
      text: "See the condition, complexity, and risk within an application before you acquire, migrate, or invest.",
    },
  ],
};

export const evidence = {
  eyebrow: "Evidence, not assurance theatre",
  title: "Confidence should be *visible.*",
  body: "EQIP does not ask teams to rely on a black box or a reassuring dashboard. It helps create a traceable view of what is known, what has changed, what has been validated, and where attention is still needed.",
  kicker: "The result is a conversation grounded in evidence:",
  points: [
    "Which business journeys are understood",
    "Which systems and dependencies are affected",
    "What has been checked before a release or transition",
    "Where risk remains and why",
    "What the organisation has learned for the next decision",
  ],
};

export const experience = {
  eyebrow: "Built on experience with complex software",
  title: "Enterprise software is never just *software.*",
  body: "It is the accumulated record of how an organisation operates: exceptions made for customers, rules shaped by regulation, decisions taken during growth, and workarounds that became essential.",
  // The four layers named in the sentence above, shown as the strata graphic.
  strata: [
    "Exceptions made for customers",
    "Rules shaped by regulation",
    "Decisions taken during growth",
    "Workarounds that became essential",
  ],
  statement:
    "EQIP is built for that reality. We combine deep quality and software assurance experience with an intelligence layer that captures how your organisation really works, so every test and every decision starts from context.",
};

export const field = {
  eyebrow: "Evidence from the field",
  title: "What changes when knowledge is *connected.*",
  linkLabel: "Read the case study",
  stories: [
    {
      title: "Enterprise ERP modernisation",
      href: "#",
      steps: [
        {
          label: "The challenge",
          text: "A business-critical transformation depended on workflows spread across legacy systems, changing requirements, and multiple operational teams.",
        },
        {
          label: "What became clear",
          text: "The organisation gained a more complete view of critical journeys, dependencies, and release risk before go-live.",
        },
        {
          label: "What changed",
          text: "Teams could focus validation where it mattered most and move into rollout with a defensible basis for confidence.",
        },
      ],
    },
    {
      title: "Regulated industry release assurance",
      href: "#",
      steps: [
        {
          label: "The challenge",
          text: "A high-impact release introduced change across customer, policy, and calculation workflows.",
        },
        {
          label: "What became clear",
          text: "The team could connect requirements, application behaviour, and validation evidence in one view.",
        },
        {
          label: "What changed",
          text: "Release conversations shifted from opinion and status reporting to evidence and informed decision-making.",
        },
      ],
    },
  ],
};

export const closing = {
  title: "The next change should not depend on what someone happens to *remember.*",
  body: "Bring your business ontology to life. Capture what your organisation knows, connect it, and validate every change with the context it deserves.",
  primary: { label: "Talk to an Expert", href: DEMO_HASH } satisfies Link,
  secondary: { label: "See EQIP in Context", href: "#where-it-matters" } satisfies Link,
};

export const footer = {
  line: "EQIP captures and connects your organisation’s knowledge, then uses it to understand, test and validate your business and software ecosystem with confidence.",
};

export const demo = {
  title: "Request a Demo",
  subtitle: "Share your details and our team will connect with you.",
  fields: {
    name: { label: "Full Name", autoComplete: "name" },
    email: { label: "Work Email", autoComplete: "email" },
    company: { label: "Company Name", autoComplete: "organization" },
    phone: { label: "Phone Number", autoComplete: "tel", placeholder: "+44 7700 900123", optional: true },
    message: { label: "Message / Requirement", placeholder: "Tell us about your systems, the change ahead, or what you would like to see.", optional: true },
  },
  submit: "Submit",
  sending: "Sending…",
  errors: {
    name: "Please enter your full name.",
    email: "Please enter a valid work email.",
    company: "Please enter your company name.",
    generic: "We couldn’t send your request just now. Please try again in a moment.",
  },
  success: {
    title: "Thank you.",
    body: "Your request is with our team. We will be in touch shortly.",
    close: "Close",
  },
};
