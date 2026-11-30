/**
 * COMPANY SITE CONFIG
 * Brand, positioning and public contact settings for Kovelun.
 */

/**
 * SITE MODE SWITCH
 * false = "Company + Articles" only: Services page, availability and CTAs are hidden.
 * true  = Services page, availability and "contact us" calls to action are shown.
 */
export const freelanceMode = true;

/**
 * CONTACT DETAILS SWITCH
 * true  = shown on the website (Contact page, footer and structured data)
 * false = hidden everywhere on the website
 */
export const showEmail = false;
export const showPhone = false;

export const siteConfig = {
  /** Legal / display name of the business */
  name: 'Kovelun',
  role: 'Independent software developer',
  headline: 'Business applications / APIs / integrations / automation',
  /** Brand name shown in the header, browser tab and link previews */
  brand: 'Kovelun',
  /** Short line shown under the brand in the header */
  tagline: 'Independent software development',
  seoTitle: 'Kovelun — Software Development for Small Businesses',
  jobTitle: 'Independent Software Developer',
  /** Used for og:image and schema. Logo for link previews. */
  image: '/images/logos/kovelun-logo-2-nodes.png',
  /** Topics used in structured data (schema.org knowsAbout) so search engines understand the expertise. */
  knowsAbout: ['ASP.NET Core', '.NET', 'C#', 'Web API', 'Microservices', 'Docker', 'Kubernetes', 'Google Kubernetes Engine (GKE)', 'Google Cloud Platform', 'AWS', 'CI/CD', 'GitHub Actions', 'GitLab CI', 'DevOps', 'Software Development', 'Cloud Deployment', 'Entity Framework Core', 'SQL Server', 'PostgreSQL', 'MongoDB'],
  description: 'Independent software development for small businesses: practical web applications, APIs, integrations and automation, backed by .NET, Python and cloud deployment experience. Working directly with clients in the UK, USA and worldwide.',
  url: '', // Set the confirmed production domain before launch.
  email: '',
  phone: '+00 000 000 0000', // only shown when showPhone = true
  location: 'India',
  remote: 'Working remotely with clients worldwide',
  timezone: 'IST (UTC+5:30)',
  social: {
    github: '',
    linkedin: '',
  },
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/', freelanceOnly: true },
  { label: 'Projects', href: '/projects/' },
  { label: 'Articles', href: '/blog/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
].filter((item) => freelanceMode || !item.freelanceOnly);

/**
 * "Open to" cards on the Home page. Items marked freelanceOnly are hidden when freelanceMode = false.
 */
export const openTo = [
  {
    title: 'Small businesses building a useful tool',
    description: 'A focused web application, dashboard, booking workflow or internal tool built around the way your business works.',
  },
  {
    title: 'Businesses connecting existing software',
    description: 'APIs, third-party integrations, data sync and workflow automation to make your current tools work better together.',
  },
  {
    title: 'Businesses improving an existing application',
    description: 'Add a feature, improve a backend, fix a technical issue or make deployment and maintenance more reliable.',
  },
];

/** Shown on Home, Services and Contact. Edit to match the hours you actually work. */
export const availability = {
  status: 'Open to independent engagements',
  overlap: [
    { region: 'Europe & UK', detail: 'Remote collaboration with planned overlap for calls and reviews.' },
    { region: 'United States', detail: 'Asynchronous updates with meetings arranged around agreed overlap hours.' },
    { region: 'Distributed teams', detail: 'Clear written updates, shared tickets and work in your existing repository.' },
  ],
  responseTime: 'For new enquiries, please allow up to two business days for a reply.',
};

export const services = [
  {
    title: 'Business applications & features',
    description: 'Focused web applications, dashboards and internal tools designed around a real business workflow. Backend development is my strongest area; I can deliver straightforward interfaces as part of a clearly scoped project.',
    points: ['Internal dashboards and admin tools', 'Booking, tracking and workflow applications', 'ASP.NET Core application backends', 'Straightforward responsive UI and API integration'],
  },
  {
    title: 'APIs & software integrations',
    description: 'Connect your application with payment, CRM, accounting, messaging or other third-party services where APIs are available.',
    points: ['REST API development and integration', 'Data exchange between existing tools', 'Authentication and webhook workflows', 'Database design and data access'],
  },
  {
    title: 'Automation & backend utilities',
    description: 'Reduce repetitive work with small scripts, scheduled jobs and backend utilities using the right tool for the task.',
    points: ['Python scripts and task automation for suitable projects', 'Data processing and file workflows', 'Background jobs and service integrations', 'Small backend APIs where the scope is clear'],
  },
  {
    title: 'Cloud setup & deployment',
    description: 'Get an application deployed and running reliably, without making the infrastructure more complicated than it needs to be.',
    points: ['Docker packaging and deployment setup', 'AWS or Google Cloud deployment support', 'Basic CI/CD pipelines and repeatable releases', 'Environment configuration and handover notes'],
  },
];

export const workProcess = [
  { title: 'Understand the problem', description: 'I learn about the product, current architecture, constraints and the outcome you need.' },
  { title: 'Agree the scope', description: 'I outline the deliverables, assumptions, milestones and estimate before implementation.' },
  { title: 'Build in small steps', description: 'Work is shared in reviewable increments, with progress and trade-offs communicated clearly.' },
  { title: 'Document and hand over', description: 'You get the relevant code, notes and handover context; ongoing support can be agreed separately.' },
];

export const workingPrinciples = [
  'Clear, written communication in English',
  'Working hours that overlap with yours',
  'Code lives in your repository from day one',
  'Tested, documented code with a working CI/CD pipeline',
  'Comfortable signing an NDA',
];

export const skillGroups = [
  {
    title: 'Cloud platforms',
    skills: ['Google Cloud (GCP)', 'Google Kubernetes Engine', 'Cloud SQL', 'Cloud Storage', 'Cloud Pub/Sub', 'Artifact Registry', 'AWS EC2', 'AWS S3', 'AWS RDS', 'AWS Lambda'],
  },
  {
    title: 'DevOps & CI/CD',
    skills: ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Linux', 'Shell scripting', 'Git'],
  },
  {
    title: 'Application development',
    skills: ['C#', '.NET', 'ASP.NET Core Web API', 'Python (scripts and suitable backend tasks)', 'HTML', 'CSS', 'JavaScript basics', 'REST APIs'],
  },
  {
    title: 'Databases & tools',
    skills: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'Query optimization', 'Swagger / OpenAPI', 'Postman'],
  },
];

/**
 * Selected professional engineering experience shown on Home and Experience.
 * These describe individual contributions in professional environments, not Kovelun agency projects.
 */
export const experience = [
  {
    role: 'Selected engineering experience',
    company: 'Professional experience',
    client: 'Event-driven batch processing',
    clientNote: 'Event-driven counter service for batch processing on Google Cloud.',
    highlights: [
      'Built a batch-completion counter service in ASP.NET Core for Cloud Pub/Sub processing.',
      'Each counter is created with its expected total and a callback URL. Processed records are added to a Redis Set, so redelivered messages never inflate the count.',
      'When the total is reached, the service calls the callback REST API to trigger the next step.',
    ],
  },
  {
    role: 'Selected engineering experience',
    company: 'Professional experience',
    client: 'Microservice design and extraction',
    clientNote: 'Splitting shared logic into an independent service on Google Cloud.',
    highlights: [
      'Built a new independent ASP.NET Core microservice by extracting core logic from an existing service shared by multiple teams.',
      'The new service can be deployed, scaled and maintained on its own.',
    ],
  },
  {
    role: 'Selected engineering experience',
    company: 'Professional experience',
    client: 'High-volume microservices platform',
    clientNote: 'Operating and optimizing a multi-service platform on Google Cloud.',
    highlights: [
      'Part of the team that operates, maintains and optimizes a seven-microservice ASP.NET Core Web API platform on Google Cloud, processing 3M+ records.',
      'Work across MongoDB for high-volume documents, Cloud SQL for transactional data, and Cloud Storage for large payloads.',
    ],
  },
];

/** Education is not shown on the company site. Kept empty so the page renders without it. */
export const education: { degree: string; institution: string; score?: string }[] = [];
