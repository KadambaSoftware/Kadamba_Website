export const PORTFOLIO_PROJECTS = [
  {
    id: 'enterprise-operations-portal',
    badge: 'Demonstration Project',
    title: 'Unified Enterprise Operations Portal',
    category: 'Enterprise Software',
    summary:
      'A demonstration web platform illustrating multi-department workflow tracking, role-based dashboards, and automated reporting.',
    overview:
      'This demonstration concept showcases how Kadamba structures complex internal operations into a fast, intuitive React and Material UI interface backed by modular cloud APIs.',
    objectives: [
      'Consolidate fragmented operational spreadsheets into a single web workspace',
      'Provide role-based views for operations leads, finance, and executives',
      'Maintain crisp readability and responsive layout across desktop and tablet',
    ],
    architecture:
      'Built with a modular React.js component library, Tailwind CSS layout grid, Material UI data tables, and RESTful API integration patterns.',
    features: [
      'Interactive department KPI overview',
      'Configurable approval & task workflows',
      'Exportable operational reports',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Material UI', 'PostgreSQL', 'Node.js'],
  },
  {
    id: 'digital-clinic-hub',
    badge: 'Demonstration Project',
    title: 'Digital Clinic & Patient Care Hub',
    category: 'Healthcare',
    summary:
      'A demonstration patient scheduling and clinician coordination concept focused on clarity, privacy, and mobile responsiveness.',
    overview:
      'Created as a reference architecture for clinics and healthcare startups seeking seamless appointment booking, digital intake forms, and structured consultation summaries.',
    objectives: [
      'Simplify appointment booking and pre-visit intake for patients on mobile devices',
      'Give clinicians a calm, distraction-free schedule and visit summary view',
      'Demonstrate strict role-based access separation between admin and clinical staff',
    ],
    architecture:
      'Engineered with accessible form validation via React Hook Form, responsive mobile-first layouts, and privacy-first API design.',
    features: [
      'Mobile-friendly appointment & intake flow',
      'Clinician daily schedule & notes workspace',
      'Role-based access control boundaries',
    ],
    stack: ['React.js', 'Framer Motion', 'React Hook Form', 'Cloud APIs', 'RBAC'],
  },
  {
    id: 'ai-knowledge-assistant',
    badge: 'Demonstration Project',
    title: 'AI Knowledge & Document Assistant',
    category: 'AI & SaaS',
    summary:
      'A multi-tenant SaaS workspace demonstration integrating retrieval-augmented search with citation-backed responses.',
    overview:
      'Demonstrates Kadamba’s approach to combining clean human-centered UI design with modern LLM orchestration, document indexing, and workspace-level access controls.',
    objectives: [
      'Enable teams to query internal manuals and SOPs in natural language',
      'Surface source citations alongside every generated answer for verification',
      'Enforce workspace-level document permissions',
    ],
    architecture:
      'Combines a responsive React.js chat and document-viewer frontend with Python-based RAG indexing and vector search.',
    features: [
      'Natural-language Q&A with source citations',
      'Document collection management',
      'Multi-tenant workspace isolation',
    ],
    stack: ['React.js', 'Python', 'RAG / LLMs', 'Vector DB', 'AWS'],
  },
  {
    id: 'omnichannel-commerce-storefront',
    badge: 'Demonstration Project',
    title: 'Modern Omnichannel Commerce Storefront',
    category: 'Retail & E-commerce',
    summary:
      'A high-speed headless e-commerce demonstration featuring responsive product discovery, instant filtering, and streamlined checkout UX.',
    overview:
      'Illustrates how Kadamba builds modern retail experiences optimized for mobile shoppers, fast page transitions, and clean inventory synchronization.',
    objectives: [
      'Deliver sub-second navigation and fluid product filtering on mobile',
      'Reduce checkout friction with clear, step-by-step form validation',
      'Connect storefront inventory cleanly to warehouse APIs',
    ],
    architecture:
      'Built on Next.js / React with edge-friendly static asset delivery, Tailwind CSS, and modular cart state management.',
    features: [
      'Responsive catalog & instant category filters',
      'Touch-optimized slide-over cart drawer',
      'Real-time stock status indicators',
    ],
    stack: ['Next.js', 'React.js', 'Tailwind CSS', 'REST APIs', 'Cloudflare'],
  },
];
