/**
 * Service detail content, from "Tanvox Website Page-wise Content" section 2.
 * Slugs match the links already used in servicesData.js.
 * Only claims that are in your documents are used here; nothing is invented.
 */
export const SERVICE_DETAILS = [
  {
    slug: 'ai-and-agents',
    title: 'AI and Agents',
    searchTitle: 'AI development and AI agents | Tanvox Technologies',
    searchDescription:
      'LLM integration, RAG systems, AI agents and intelligent automation built for real business workflows.',
    h1: 'AI agents and automation that do real work',
    summary:
      'We turn your business data and repetitive processes into intelligent capabilities, with AI that works alongside your teams.',
    challenge:
      'Many organizations want AI but are unsure where to start. Data sits in separate systems, processes stay manual, and early experiments never reach production.',
    deliver: [
      'AI and machine learning solutions built around your data',
      'Generative AI applications',
      'Large language model (LLM) integration',
      'Retrieval-augmented generation (RAG) systems that answer from your own knowledge',
      'AI-powered business automation and workflow orchestration',
      'Intelligent document processing',
      'Enterprise AI assistants and copilots for support, sales, HR, finance and knowledge management',
      'Autonomous and multi-agent systems for complex tasks',
      'Predictive analytics and decision intelligence',
    ],
    youGet: ['A working AI feature or agent in production', 'An architecture document', 'Evaluation results', 'A handover with documentation'],
    weNeed: ['Access to the relevant data and systems', 'A named business owner', 'Example tasks the AI should handle'],
    steps: ['Discover the use case', 'Prepare the data', 'Build and test', 'Deploy with guardrails', 'Monitor and improve'],
    stack: ['OpenAI API', 'LangChain', 'TensorFlow', 'Python', 'Vector databases'],
    faqs: [
      { q: 'Do you need to train our own model?', a: 'Often not. We start by integrating existing models with your data and only build custom models when the use case needs them.' },
      { q: 'Will our data stay private?', a: 'We design access controls and data handling with you before any build starts.' },
      { q: 'How do we know it works?', a: 'We agree test cases and success measures up front and report against them.' },
    ],
    related: ['ai-security', 'software-and-saas'],
  },
  {
    slug: 'ai-security',
    title: 'AI Security and Cybersecurity',
    searchTitle: 'AI security and cybersecurity services | Tanvox Technologies',
    searchDescription:
      'Application security, identity and access, DevSecOps and AI governance built into your technology lifecycle.',
    h1: 'Secure your applications, data and AI',
    summary:
      'We integrate security into every stage of the technology lifecycle instead of treating it as an afterthought.',
    challenge:
      'New AI tools and cloud services widen the surface attackers can reach, while data privacy expectations keep rising.',
    deliver: [
      'AI security and AI application protection',
      'Application security reviews',
      'Identity and access management',
      'Data protection and privacy controls',
      'Secure API architecture',
      'DevSecOps pipelines',
      'Vulnerability assessment and remediation',
      'Security automation and log management',
      'Incident monitoring and response workflows',
      'AI governance and access controls',
      'Secure cloud infrastructure',
    ],
    youGet: ['A prioritized findings report', 'Fixes or fix guidance', 'Hardened pipelines and monitoring', 'A security checklist for your team'],
    weNeed: ['Access to code and environments under agreement', 'A contact who can approve changes'],
    steps: ['Assess', 'Prioritize', 'Fix and harden', 'Monitor', 'Review regularly'],
    stack: ['OAuth 2.0', 'JWT', 'AWS KMS', 'SIEM', 'Vault'],
    faqs: [
      { q: 'Can you work with our existing tools?', a: 'Yes. We start from what you run today.' },
      // TODO(content owner): add a certifications answer ONLY if you hold certifications you can prove.
      { q: 'How is AI security different?', a: 'AI systems add risks such as exposed data and uncontrolled access to tools, so we add governance and access controls specific to them.' },
    ],
    related: ['cloud-devops-finops', 'ai-and-agents'],
  },
  {
    slug: 'software-and-saas',
    title: 'Software and SaaS Engineering',
    searchTitle: 'Custom software and SaaS development | Tanvox Technologies',
    searchDescription: 'Enterprise web apps, multi-tenant SaaS and mobile apps, engineered from concept to production.',
    h1: 'From idea to production-ready product',
    summary:
      'Every business has unique requirements. We design and build software that matches your processes and grows with you.',
    challenge: 'Off-the-shelf tools rarely fit, and fragile first versions are hard to scale.',
    deliver: [
      'Enterprise web applications and portals',
      'Custom business applications',
      'SaaS product architecture and multi-tenant platforms',
      'Subscription and billing systems',
      'Workflow management systems',
      'API development and third-party integration',
      'Cross-platform mobile applications',
      'Legacy application modernization',
      'Maintenance and enhancement of custom applications',
    ],
    youGet: ['Working releases every sprint', 'Source code and documentation you own', 'Deployment to your cloud', 'A handover'],
    weNeed: ['A product owner', 'Access to users for feedback', 'Any existing systems we must integrate with'],
    steps: ['Discovery and architecture', 'UI/UX design', 'Build in sprints', 'Test and secure', 'Launch and support'],
    stack: ['React', 'Angular', 'Next.js', 'Node.js', 'Django', '.NET', 'PostgreSQL', 'MongoDB'],
    faqs: [
      { q: 'Who owns the code?', a: 'You do, as agreed in the contract.' },
      { q: 'Can you start with an MVP?', a: 'Yes. We help define the smallest version worth launching and build from there.' },
      { q: 'Do you support the product after launch?', a: 'Yes, through our managed services and AMC.' },
    ],
    related: ['enterprise-platforms', 'managed-services-amc'],
  },
  {
    slug: 'enterprise-platforms',
    title: 'Enterprise Platforms',
    searchTitle: 'ERP, CRM and HRM development | Tanvox Technologies',
    searchDescription: 'Connected ERP, CRM, HRM and business operating systems, built or customized to fit how you work.',
    h1: 'One connected system for your whole business',
    summary:
      'Businesses need more than separate applications. We build and customize integrated platforms that unify finance, people, customers and operations.',
    challenge: 'Fragmented systems, manual processes and no single view of the business.',
    deliver: [
      'ERP: financial and accounting management, inventory and procurement, operations and resource planning, project and department management, reporting and business intelligence',
      'CRM: lead and opportunity management, customer lifecycle management, sales pipeline automation, customer engagement, support and relationship management',
      'HRM: employee lifecycle management, recruitment and onboarding, attendance and leave, payroll integration, performance and workforce management',
      'Business Operating System: one environment that connects people, finance, customers, projects, inventory, communication, automation with AI agents, and analytics',
    ],
    youGet: ['A platform configured to your processes', 'Data migration', 'User training', 'Reporting dashboards'],
    weNeed: ['Process owners from each department', 'Access to current data'],
    steps: ['Map your processes', 'Design the platform', 'Build and integrate', 'Migrate and train', 'Support and extend'],
    stack: ['React', 'Angular', 'Node.js', 'Django', '.NET', 'PostgreSQL', 'Power BI'],
    faqs: [
      { q: 'Build or buy?', a: 'We help you decide. Sometimes customizing an existing platform is faster than building.' },
      { q: 'Can it connect to our current tools?', a: 'Yes. Integration is part of the scope.' },
      { q: 'Can we start with one module?', a: 'Yes. Many clients begin with a single area and add more.' },
    ],
    related: ['software-and-saas', 'cloud-devops-finops'],
  },
  {
    slug: 'cloud-devops-finops',
    title: 'Cloud, DevOps and FinOps',
    searchTitle: 'Cloud, DevOps and FinOps services | Tanvox Technologies',
    searchDescription: 'AWS architecture, migration, Kubernetes, CI/CD and cloud cost optimization from one engineering team.',
    h1: 'Faster delivery, lower cloud bills',
    summary:
      'Cloud should enable growth without adding unnecessary cost or complexity. We design, move and manage environments that balance performance, scale, security and spend.',
    challenge: 'Slow releases, outages, and a cloud bill nobody can explain.',
    deliver: [
      'AWS cloud architecture and infrastructure design',
      'Cloud migration and modernization',
      'Hybrid and multi-cloud strategy',
      'Kubernetes, Docker and container orchestration',
      'Infrastructure as code with Terraform',
      'CI/CD automation',
      'High availability and disaster recovery',
      'Monitoring and observability',
      'FinOps: cost assessment, utilization analysis, spending visibility, budgeting and forecasting, cost allocation, rightsizing, automated cost controls and reporting',
    ],
    youGet: ['A documented architecture', 'Automated pipelines', 'Monitoring dashboards', 'A cost report with savings actions', 'Runbooks'],
    weNeed: ['Read access to your cloud accounts and billing', 'A technical contact'],
    steps: ['Assess', 'Design', 'Build or migrate', 'Automate', 'Optimize cost and performance'],
    stack: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Kubernetes', 'Docker', 'Jenkins', 'GitHub Actions', 'Prometheus'],
    faqs: [
      { q: 'Will migration cause downtime?', a: 'We plan migrations to keep downtime minimal and agree the plan with you first.' },
      { q: 'How do you cut cloud cost?', a: 'We measure usage, remove waste, rightsize resources and add automatic cost controls.' },
      { q: 'Do you work outside AWS?', a: 'Yes. We also work with Azure and Google Cloud.' },
    ],
    related: ['ai-security', 'managed-services-amc'],
  },
  {
    slug: 'managed-services-amc',
    title: 'Managed Services and AMC',
    searchTitle: 'Managed services and annual maintenance contracts | Tanvox Technologies',
    searchDescription: 'Application support, cloud monitoring, patching and SLA-based maintenance from the team that built it.',
    h1: 'We keep your systems running',
    summary:
      'Applications, infrastructure and enterprise platforms need continuous attention to stay secure, reliable and efficient. We provide annual maintenance contracts and ongoing support.',
    challenge: 'After launch, nobody owns updates, patches, backups and incidents.',
    deliver: [
      'Application maintenance and support',
      'Bug fixing and performance improvements',
      'Cloud infrastructure monitoring',
      'Server and database maintenance',
      'Security updates and patch management',
      'Backup and recovery management',
      'Infrastructure optimization',
      'Technical troubleshooting',
      'Version upgrades and modernization',
      'SLA-based maintenance and support',
      'Continuous monitoring and operational assistance',
    ],
    youGet: ['A named support team', 'Response targets in writing', 'Regular health reports', 'A clear escalation path'],
    weNeed: ['System access', 'Documentation where it exists', 'An agreed list of critical systems'],
    steps: ['Review the system', 'Agree scope and SLA', 'Onboard monitoring', 'Support and report', 'Improve continuously'],
    stack: [],
    // TODO(content owner): response targets must be confirmed before publishing.
    faqs: [
      { q: 'Can you support software you did not build?', a: 'Yes, after a short review of the system.' },
      { q: 'What does an AMC cover?', a: 'The scope is written into your contract; the list above is our standard scope.' },
      { q: 'How do I report an issue?', a: 'Through the contact details in your agreement, or by writing to us from the Contact page.' },
    ],
    related: ['software-and-saas', 'cloud-devops-finops'],
  },
];

export const getService = (slug) => SERVICE_DETAILS.find((s) => s.slug === slug);
