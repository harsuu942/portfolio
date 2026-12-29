export interface ServicePage {
  slug: string;
  /** Short name used in links, breadcrumbs and structured data. */
  name: string;
  /** Browser/search title; the layout appends "| Harsh Shah". */
  title: string;
  description: string;
  h1: string;
  intro: string;
  ogSubtitle: string;
  buildHeading: string;
  build: { title: string; desc: string }[];
  /** Ids from allProjects in components/sections/Projects.tsx. */
  projectIds: string[];
  guide: { heading: string; paragraphs: string[] };
  stack: string[];
  faqs: { q: string; a: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "flutter-app-development",
    name: "Flutter app development",
    title: "Flutter App Development for iOS & Android",
    description:
      "Hire a Flutter developer with 8+ years of experience. iOS and Android apps with offline sync, payments, chat and live video, taken through to both app stores.",
    h1: "Flutter app development for iOS and Android",
    intro:
      "I'm Harsh Shah. I design, build and release Flutter apps for startups and companies in the US, UK, Europe and India. You get one codebase for iPhone and Android, a working prototype in 2–4 weeks, and full ownership of the code.",
    ogSubtitle: "One codebase for iPhone and Android, from prototype to both app stores.",
    buildHeading: "What I build with Flutter",
    build: [
      {
        title: "New apps for both stores",
        desc: "From wireframes to a released app on the App Store and Google Play, with automated builds so later updates are routine.",
      },
      {
        title: "Offline-first business apps",
        desc: "Field and operations apps that keep working without a signal and sync when the connection returns.",
      },
      {
        title: "Payments",
        desc: "Stripe, in-app payments and QR payment flows, with biometric lock and encrypted local storage where money is involved.",
      },
      {
        title: "Chat, audio and video",
        desc: "Real-time messaging over WebSockets, push notifications, and live video or calling with Agora and Quickblox.",
      },
    ],
    projectIds: ["gymfans", "checkhub", "explore-pay", "cursinn"],
    guide: {
      heading: "Flutter or native: which should you choose?",
      paragraphs: [
        "Flutter suits most business, marketplace, social and booking apps. The same code runs on iPhone and Android, so you design, test and maintain one app instead of two.",
        "Native development is the better choice when the app depends heavily on one platform or on specialist hardware. CurSinn MyHealth, listed above, is native Android in Kotlin and reads blood pressure, ECG and pulse oximetry data from Bluetooth medical devices.",
        "I work in both, so we can decide on the first call based on what your app has to do.",
      ],
    },
    stack: ["Flutter & Dart", "Android (Kotlin/Java)", "iOS Swift", "Firebase", "AWS", "SQLite", "WebSockets", "Agora", "Stripe", "App Store & Play Store CI/CD"],
    faqs: [
      {
        q: "How long does it take to build a Flutter app?",
        a: "A working prototype usually takes 2–4 weeks. The time to a full release depends on the number of screens, integrations and user roles, so the first step is a short discovery phase that produces an architecture spec.",
      },
      {
        q: "How much does a Flutter app cost?",
        a: "It depends on the scope. You can start with a fixed-scope sprint of 2–4 weeks, so you know what you are paying for before you commit to the full build, or work with me on a dedicated retainer.",
      },
      {
        q: "Will I own the source code?",
        a: "Yes. You own 100% of the source code and intellectual property. The app is built in your private repositories and cloud accounts, under a mutual NDA.",
      },
      {
        q: "Do you also build the backend?",
        a: "Yes. I build the APIs, database, admin dashboard and cloud setup as well as the app, usually on Firebase or AWS.",
      },
    ],
  },
  {
    slug: "ai-agent-development",
    name: "AI agent development",
    title: "AI Agent Development & MCP Integration",
    description:
      "Hire an AI agent developer for tool-calling agents, MCP servers and RAG over your own data. AWS Bedrock experience, guardrails, and a prototype in 2–4 weeks.",
    h1: "AI agent development for your data and tools",
    intro:
      "I'm Harsh Shah. I build AI agents that answer questions from your company's data and take actions in the systems you already use. Each project starts with a feasibility check and a clear way to measure accuracy, so you know whether the agent works before you roll it out.",
    ogSubtitle: "Tool-calling agents, MCP servers and RAG, tested on your own data.",
    buildHeading: "What I build",
    build: [
      {
        title: "Tool-calling agents",
        desc: "Single and multi-agent systems on AWS Bedrock AgentCore that call your APIs, with guardrails and reason codes for what they do.",
      },
      {
        title: "MCP servers",
        desc: "Model Context Protocol servers that give AI assistants controlled access to your databases, catalogs and internal tools.",
      },
      {
        title: "Questions in plain English",
        desc: "Business questions turned into SQL and BI queries, grounded in a verified data catalog.",
      },
      {
        title: "RAG over documents",
        desc: "Search and answers over long PDFs, regulations and medical documents, using ColBERT re-ranking and the Milvus vector database.",
      },
    ],
    projectIds: ["agentic-bi", "regulatory-rag", "voice-recruiter"],
    guide: {
      heading: "Do you need an agent, or just good search?",
      paragraphs: [
        "If people need answers from documents, a retrieval (RAG) system is usually enough. It is simpler to test and cheaper to run than an agent.",
        "An agent makes sense when the job has several steps, such as looking something up, deciding what to do, and then updating another system. The more it can change, the more it needs limits, logs and human approval at the right points.",
        "I check this in the first week, along with whether your data is ready, before any code is written.",
      ],
    },
    stack: ["Model Context Protocol", "AWS Bedrock AgentCore", "Amazon DataZone", "Python", "FastAPI", "ColBERT", "Milvus", "RAGAS", "vLLM", "LLaMA 3 / Mistral"],
    faqs: [
      {
        q: "How long does it take to build an AI agent?",
        a: "Expect a feasibility assessment in week 1 and a working prototype with benchmark results in weeks 2–4. Hardening it for production, with guardrails, fallbacks and automated tests, typically follows in weeks 4–6.",
      },
      {
        q: "How do you stop the AI from making things up?",
        a: "No method removes the risk completely, so I design for it. Answers are grounded in your own data, low-confidence answers are flagged, and accuracy is measured with the RAGAS evaluation framework.",
      },
      {
        q: "Will our data be used to train someone else's model?",
        a: "It doesn't have to leave your control. I can deploy open-source models such as LLaMA 3 or Mistral in a private cloud on AWS, with zero data retention.",
      },
      {
        q: "Can the agent work with our existing systems?",
        a: "Usually, yes. If a system has an API or a database, an MCP server can expose the parts the agent needs. I have worked with AWS data stacks including Athena, Glue, DataZone and Airflow.",
      },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS development",
    title: "SaaS Development: MVPs & Web Platforms",
    description:
      "Hire a SaaS developer who runs a SaaS product of their own. MVPs, dashboards, user roles, billing and APIs in Next.js and TypeScript. You own the code.",
    h1: "SaaS development, from MVP to live product",
    intro:
      "I'm Harsh Shah. I build SaaS products for clients, and I founded and built one of my own: CrewlyOps, a live platform for client work, HR and payroll. I can take your idea from first screens to a product people sign up for.",
    ogSubtitle: "MVPs, dashboards and web platforms from the founder of CrewlyOps.",
    buildHeading: "What I build",
    build: [
      {
        title: "SaaS MVPs",
        desc: "The smallest version customers can use, built so you can keep extending it instead of starting again.",
      },
      {
        title: "Dashboards and admin panels",
        desc: "Role-based access, live charts, report exports and the internal tools your team needs to run the product.",
      },
      {
        title: "Booking and marketplace platforms",
        desc: "Scheduling, matching, split payments with Stripe Connect, and separate portals for customers and operators.",
      },
      {
        title: "APIs and integrations",
        desc: "REST and GraphQL APIs, webhooks and real-time updates that connect your product to other systems.",
      },
    ],
    projectIds: ["crewlyops", "saas-dashboard", "sports-booking-web", "liivra-realestate"],
    guide: {
      heading: "What should go in the first version?",
      paragraphs: [
        "Pick one type of user and the one job they would pay for. Build that properly, along with sign-up, user roles and a basic admin view.",
        "Leave out anything you can do by hand for the first customers, such as detailed reports or complex settings. Real usage will tell you which of those matter.",
        "Some things are expensive to change later, so they are worth getting right at the start: how each customer's data is kept separate, how permissions work, and how billing is modelled.",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Firebase", "AWS", "Stripe"],
    faqs: [
      {
        q: "How long does it take to build a SaaS MVP?",
        a: "I work in 2–4 week sprints, and the first one delivers a working prototype. How many sprints an MVP needs depends on the features, and we agree that after a short discovery phase.",
      },
      {
        q: "How much does SaaS development cost?",
        a: "It depends on the scope. You can start with a fixed-scope sprint of 2–4 weeks to get a prototype and a technical plan, then decide on the rest, or work with me on a dedicated retainer.",
      },
      {
        q: "Can you build a mobile app for the same product?",
        a: "Yes. I also build Flutter apps for iOS and Android, so the web platform and the mobile app can share one backend.",
      },
      {
        q: "Who owns the product when it is finished?",
        a: "You do. You own 100% of the source code and intellectual property, and everything is built in your own repositories and cloud accounts under a mutual NDA.",
      },
    ],
  },
  {
    slug: "shopify-development",
    name: "Shopify development",
    title: "Shopify Store Development & Shopify Plus",
    description:
      "Hire a Shopify developer for custom stores, Shopify Plus, headless Next.js storefronts, custom apps, payment setup, speed work and store migration.",
    h1: "Shopify store development and Shopify Plus",
    intro:
      "I'm Harsh Shah. I build custom Shopify storefronts, apps and wholesale portals for brands that have outgrown an off-the-shelf theme. The focus is a fast store that is easy to buy from, on phones first.",
    ogSubtitle: "Custom stores, headless storefronts, apps and migrations.",
    buildHeading: "What I build",
    build: [
      {
        title: "Custom Shopify stores",
        desc: "Storefronts in Liquid designed around your products, including product configurators, upsells and multi-currency.",
      },
      {
        title: "Headless storefronts",
        desc: "Next.js front ends on top of Shopify's APIs, for stores that need more than a theme allows.",
      },
      {
        title: "Custom apps and integrations",
        desc: "Private Shopify apps, ERP and inventory sync, and payment options such as Stripe, PayPal and Klarna.",
      },
      {
        title: "Migration and speed",
        desc: "Moving your catalog and store to Shopify, and making slow stores load faster on mobile.",
      },
    ],
    projectIds: ["shopify-plus-store", "b2b-wholesale-portal"],
    guide: {
      heading: "Custom theme or headless?",
      paragraphs: [
        "A custom Liquid theme is the right choice for most stores. It costs less to build and maintain, your team can edit pages in the Shopify admin, and most apps work with it directly.",
        "Go headless when the storefront has to do something a theme can't, such as tiered wholesale pricing with its own ordering flow. You get full control of the front end, but you also take on a separate website to host and maintain.",
        "If you aren't sure, start with the theme. You can move to headless later and keep your products, orders and customers in Shopify.",
      ],
    },
    stack: ["Shopify", "Shopify Plus", "Liquid", "Custom Shopify apps", "Next.js", "GraphQL", "Tailwind CSS", "Stripe", "PayPal", "Klarna"],
    faqs: [
      {
        q: "How much does a custom Shopify store cost?",
        a: "It depends on the design, the number of integrations and whether you are migrating from another platform. You can start with a fixed-scope sprint of 2–4 weeks, so the cost and deliverables are agreed up front.",
      },
      {
        q: "Can you improve my existing store instead of rebuilding it?",
        a: "Yes. Speed work, cart improvements, new sections and custom apps can all be done on the store you already have.",
      },
      {
        q: "Can you move my store to Shopify?",
        a: "Yes. I handle catalog and store migration. Old product and category addresses should redirect to the new ones so you keep your search rankings, and that is part of planning the move.",
      },
      {
        q: "Do you build B2B or wholesale stores?",
        a: "Yes. I have built a headless wholesale portal on Shopify with volume pricing, net-30 invoicing and ERP inventory sync.",
      },
    ],
  },
];

export const servicePath = (slug: string) => `/services/${slug}`;
export const getService = (slug: string) => servicePages.find((s) => s.slug === slug);
