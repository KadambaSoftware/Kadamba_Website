export const INSIGHTS = [
  {
    id: 'sustainable-frontend-architecture',
    draftBadge: 'Sample Draft Article',
    featured: true,
    category: 'Architecture',
    title: 'Designing Frontend Architectures That Outlast Framework Churn',
    excerpt:
      'How clear separation between domain data, reusable UI primitives, and service adapters keeps React codebases maintainable.',
    author: 'Kadamba Engineering Editorial',
    date: 'Draft · Dec 2026',
    readTime: '5 min read',
    content: [
      'Enterprise web applications rarely slow down because of a missing feature—they slow down when business logic, API calls, and presentation markup become tightly coupled.',
      'At Kadamba Software, we structure React applications around clear boundaries: centralized data modules, headless hooks, reusable UI primitives, and stateless service wrappers.',
      'This discipline enables teams to update dependencies, swap external services, and onboard new developers cleanly without rewriting the entire interface.',
    ],
  },
  {
    id: 'enterprise-rag-security',
    draftBadge: 'Sample Draft Article',
    featured: false,
    category: 'AI & ML',
    title: 'Practical Guardrails for Business Generative AI & RAG',
    excerpt:
      'Key considerations for document access control, citation grounding, and human-in-the-loop review when adopting LLMs.',
    author: 'Kadamba AI Practice',
    date: 'Draft · Nov 2026',
    readTime: '6 min read',
    content: [
      'Moving an AI prototype into a real business workflow requires thoughtful attention to data boundaries and output verification.',
      'Retrieval-Augmented Generation (RAG) works best when document permissions are checked before context is retrieved and every answer links back to its source.',
      'By pairing clean UI design with transparent citations, teams gain faster access to organizational knowledge while maintaining human oversight.',
    ],
  },
  {
    id: 'responsive-design-systems',
    draftBadge: 'Sample Draft Article',
    featured: false,
    category: 'UI/UX Design',
    title: 'Building Responsive Design Systems with Fluid Typography',
    excerpt:
      'Using CSS clamp(), viewport units, and modular Tailwind tokens to create interfaces that feel natural on every screen.',
    author: 'Kadamba Design Team',
    date: 'Draft · Nov 2026',
    readTime: '4 min read',
    content: [
      'True responsiveness goes beyond shrinking desktop layouts to fit a phone screen. Each breakpoint should adapt its hierarchy, spacing, and touch targets thoughtfully.',
      'Combining CSS clamp() for fluid headings with Tailwind’s responsive grid utilities ensures balanced proportions from 320px mobile viewports to ultra-wide monitors.',
    ],
  },
  {
    id: 'cloud-devops-foundations',
    draftBadge: 'Sample Draft Article',
    featured: false,
    category: 'Cloud & DevOps',
    title: 'Why Automated CI/CD and Infrastructure as Code Matter Early',
    excerpt:
      'Establishing repeatable deployments and environment parity from day one saves teams countless hours as products grow.',
    author: 'Kadamba Cloud Practice',
    date: 'Draft · Oct 2026',
    readTime: '5 min read',
    content: [
      'Manual deployments introduce unnecessary risk into every release. Automating builds, linting, and environment provisioning creates confidence across the engineering team.',
      'Even small teams benefit from defining infrastructure declaratively so staging and production environments remain consistent.',
    ],
  },
];
