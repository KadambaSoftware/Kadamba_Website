export const SERVICES = [
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    shortDesc: 'High-speed, accessible web platforms engineered with modern React, Next.js, and cloud-native APIs.',
    introduction:
      'We design and engineer responsive web applications that combine intuitive user interfaces with resilient, maintainable frontend and API architectures.',
    problemsAddressed: [
      'Slow, legacy web portals that frustrate users and hurt conversion',
      'Fragmented UI patterns across multiple internal and customer-facing apps',
      'Poor mobile responsiveness and accessibility compliance gaps',
    ],
    solutionsProvided: [
      'Component-driven React.js & Next.js web applications',
      'Reusable enterprise design systems and accessible UI libraries',
      'Progressive Web Apps (PWAs) with fast initial load and clean routing',
    ],
    capabilities: [
      'Single-Page & Server-Rendered Web Apps',
      'Design Systems & Component Libraries',
      'Core Web Vitals & WCAG Accessibility Optimization',
      'API Integration & State Management',
    ],
    approach:
      'We start with user-flow mapping and information architecture, build modular UI primitives in Tailwind CSS and Material UI, and validate performance across mobile and desktop viewports.',
    tech: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Material UI'],
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development',
    shortDesc: 'Native-feel iOS and Android experiences built for performance, offline resilience, and fluid UX.',
    introduction:
      'We build reliable mobile applications for iOS and Android that keep users engaged whether they are on high-speed networks or working in the field.',
    problemsAddressed: [
      'Maintaining separate, costly codebases for iOS and Android',
      'Unreliable mobile experiences under intermittent network connectivity',
      'Inconsistent UX between web and mobile product surfaces',
    ],
    solutionsProvided: [
      'Cross-platform React Native and Flutter applications',
      'Offline-first local caching and background synchronization',
      'Biometric authentication, push notifications, and native device APIs',
    ],
    capabilities: [
      'iOS & Android Cross-Platform Development',
      'Offline-First Architecture & Sync',
      'Real-Time Notifications & Telemetry',
      'App Store & Play Store Release Readiness',
    ],
    approach:
      'We prototype touch-first navigation early, optimize battery and memory usage, and test across real device resolutions and orientations.',
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    id: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    shortDesc: 'Applied generative AI, LLM orchestration, predictive analytics, and intelligent automation.',
    introduction:
      'We help organizations apply practical AI—from retrieval-augmented knowledge assistants to predictive forecasting—grounded in data privacy and measurable utility.',
    problemsAddressed: [
      'Time-consuming manual document search, triage, and data entry',
      'Unstructured organizational knowledge locked inside PDFs and silos',
      'Difficulty moving AI prototypes safely into production workflows',
    ],
    solutionsProvided: [
      'Private Retrieval-Augmented Generation (RAG) & AI copilots',
      'Predictive analytics and anomaly detection pipelines',
      'Document extraction, classification, and workflow automation',
    ],
    capabilities: [
      'Enterprise RAG & Custom LLM Copilots',
      'Predictive Forecasting & Scoring Models',
      'Document & Vision Intelligence Pipelines',
      'Evaluation Harnesses & Guardrail Design',
    ],
    approach:
      'We identify high-ROI automation candidates, establish strict data-access boundaries, and pair model outputs with human-in-the-loop review interfaces.',
    tech: ['Python', 'PyTorch', 'LangChain', 'Vertex AI', 'OpenAI / Gemini APIs'],
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    shortDesc: 'Bespoke mission-critical systems designed around your exact operational workflows and compliance.',
    introduction:
      'When off-the-shelf software forces your team into rigid workarounds, we engineer custom platforms tailored precisely to how your business operates.',
    problemsAddressed: [
      'Manual spreadsheet-driven processes prone to human error',
      'Disconnected legacy tools that lack modern APIs',
      'Rising licensing costs for generic software that only fits 50% of needs',
    ],
    solutionsProvided: [
      'Domain-driven core business platforms and internal portals',
      'Legacy system modernization and modular API layers',
      'Automated reporting, audit trails, and role-based access control',
    ],
    capabilities: [
      'Domain-Driven Custom Platforms',
      'Legacy Modernization & Migration',
      'Third-Party ERP/CRM Integrations',
      'Automated Testing & Documentation',
    ],
    approach:
      'We model your core domain entities first, deliver working increments in short sprints, and ensure clean code ownership and documentation.',
    tech: ['Java', 'Node.js', 'Python', 'Go', 'PostgreSQL'],
  },
  {
    id: 'saas-product-development',
    title: 'SaaS Product Development',
    shortDesc: 'Multi-tenant SaaS architectures engineered for rapid onboarding, billing, and global scale.',
    introduction:
      'From initial MVP to multi-tenant enterprise readiness, we partner with founders and product teams to build scalable SaaS applications.',
    problemsAddressed: [
      'Slow time-to-market delaying customer validation and fundraising',
      'Architectural bottlenecks when onboarding larger multi-user tenants',
      'Complex subscription billing, permissions, and onboarding friction',
    ],
    solutionsProvided: [
      'Multi-tenant architecture with clean tenant data isolation',
      'Self-serve onboarding, RBAC, and subscription billing integration',
      'Usage analytics dashboards and customer admin portals',
    ],
    capabilities: [
      'Multi-Tenant Data & Auth Architecture',
      'Subscription & Usage Billing Workflows',
      'Self-Serve Onboarding & Admin Portals',
      'Audit Logging & Enterprise Readiness',
    ],
    approach:
      'We prioritize core user value for v1 launch while establishing clean tenant boundaries so future enterprise features slot in smoothly.',
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    shortDesc: 'Automated CI/CD, Kubernetes orchestration, Infrastructure as Code, and cloud cost optimization.',
    introduction:
      'We build automated, reproducible cloud infrastructure that accelerates software delivery while keeping reliability and cloud spend under control.',
    problemsAddressed: [
      'Manual, error-prone deployments and environment drift',
      'Unpredictable downtime during traffic spikes',
      'Underutilized cloud resources driving unnecessary monthly costs',
    ],
    solutionsProvided: [
      'Infrastructure as Code (IaC) with Terraform and automated CI/CD',
      'Containerized workloads with Docker and Kubernetes',
      'Centralized logging, monitoring, and cloud cost optimization',
    ],
    capabilities: [
      'AWS, Azure & GCP Cloud Architecture',
      'Kubernetes & Container Orchestration',
      'GitOps CI/CD & Terraform Automation',
      'Observability & Cloud Cost Optimization',
    ],
    approach:
      'We codify every environment, automate build-test-deploy pipelines, and instrument clear health metrics for rapid incident response.',
    tech: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Human-centered product design combining minimal clarity with measurable usability.',
    introduction:
      'We craft clean, intuitive digital experiences grounded in user research, clear visual hierarchy, and scalable design systems.',
    problemsAddressed: [
      'Cluttered interfaces that overwhelm users and increase support tickets',
      'Inconsistent visual styling across web and mobile screens',
      'Slow handoff between design concepts and frontend engineering',
    ],
    solutionsProvided: [
      'User journey mapping, wireframes, and interactive prototypes',
      'Tokenized design systems aligned directly to React & Tailwind',
      'Responsive layouts and accessible contrast/typography standards',
    ],
    capabilities: [
      'UX Research & Information Architecture',
      'Interactive Figma Prototyping',
      'Enterprise Design Systems & Tokens',
      'Responsive & Accessibility Audits',
    ],
    approach:
      'We design mobile-first and desktop-ready layouts using consistent spacing, typography, and colour tokens that translate cleanly into code.',
    tech: ['Figma', 'Design Tokens', 'Tailwind CSS', 'Material UI'],
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting',
    shortDesc: 'Strategic technology roadmaps, architecture reviews, and technical advisory.',
    introduction:
      'We help leadership teams make confident technology decisions—aligning software architecture, vendor selection, and engineering roadmaps to business goals.',
    problemsAddressed: [
      'Uncertainty around build-vs-buy or cloud migration trade-offs',
      'Accumulated technical debt slowing down product teams',
      'Lack of clear architecture governance across growing teams',
    ],
    solutionsProvided: [
      'Comprehensive codebase, security, and architecture assessments',
      'Phased modernization roadmaps and technology selection guidance',
      'Engineering workflow and delivery process optimization',
    ],
    capabilities: [
      'Architecture & Codebase Audits',
      'Build-vs-Buy & Stack Advisory',
      'Modernization Roadmaps',
      'Delivery & Engineering Governance',
    ],
    approach:
      'We conduct structured technical discovery with your stakeholders and deliver actionable, prioritized recommendations without unnecessary jargon.',
    tech: ['C4 Architecture', 'Cloud FinOps', 'Agile Delivery', 'System Design'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    shortDesc: 'Security-first application engineering, DevSecOps, vulnerability assessment, and access hardening.',
    introduction:
      'We embed security into every stage of the software lifecycle—protecting applications, APIs, and user data against modern threats.',
    problemsAddressed: [
      'Exposed APIs, weak authentication flows, and misconfigured cloud permissions',
      'Lack of automated security checks in CI/CD pipelines',
      'Growing regulatory and enterprise customer security expectations',
    ],
    solutionsProvided: [
      'OWASP-aligned application and API security hardening',
      'Role-based access control (RBAC), OAuth2/OIDC, and secrets management',
      'Automated dependency and container vulnerability scanning',
    ],
    capabilities: [
      'Application & API Security Reviews',
      'Zero-Trust Identity & IAM Hardening',
      'DevSecOps Pipeline Integration',
      'Security-First Architecture Design',
    ],
    approach:
      'We apply least-privilege principles across frontend, API, and cloud layers, integrating automated scanning directly into every pull request.',
    tech: ['OWASP', 'OAuth2 / OIDC', 'Cloudflare', 'Snyk', 'Vault'],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    shortDesc: 'End-to-end modernization of legacy operations into agile, data-driven digital ecosystems.',
    introduction:
      'We guide organizations through practical digital transformation—replacing manual bottlenecks with connected cloud platforms and real-time operational visibility.',
    problemsAddressed: [
      'Data silos across departments preventing unified decision-making',
      'Paper-heavy or manual approval workflows slowing customer response',
      'Aging on-premise systems that cannot support remote or mobile teams',
    ],
    solutionsProvided: [
      'Phased modernization of core operational workflows',
      'Unified web portals, automated notifications, and executive dashboards',
      'Data pipeline integration and team onboarding support',
    ],
    capabilities: [
      'Workflow Digitization & Automation',
      'Data Consolidation & BI Dashboards',
      'Legacy System Decoupling',
      'Phased Rollout & Team Enablement',
    ],
    approach:
      'We focus on high-impact operational wins first, ensuring smooth adoption by your team at every step rather than disruptive big-bang rewrites.',
    tech: ['Cloud Platforms', 'REST / Event APIs', 'React.js', 'Modern Databases'],
  },
];
