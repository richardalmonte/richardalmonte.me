/** Canonical origin; canonical URLs, Open Graph and sitemap always use it. */
export const SITE_URL = 'https://richardalmonte.me';

/** Display name used in the nav, footer, meta tags and structured data. */
export const SITE_NAME = 'Richard Almonte';

/** Role line used in the page title and JSON-LD. */
export const SITE_JOB_TITLE = 'Software engineer & founder';

/** GitHub profile (confirmed). */
export const GITHUB_URL = 'https://github.com/richardalmonte';

/** Link-in-bio page, used only as a JSON-LD `sameAs` entry (confirmed). */
export const BIO_PAGE_URL = 'https://trckl.eu/page/richardalmonte';

/** Contact email (confirmed, hosted on Zoho Mail). Rendered as a plain `mailto:` link. */
export const EMAIL_ADDRESS: string | null = 'hello@richardalmonte.me';

/** LinkedIn profile (confirmed). */
export const LINKEDIN_URL: string | null = 'https://www.linkedin.com/in/richardalmonte/';


/** Third proof-strip item: professional software development since September 2014 (LinkedIn). */
export const EXPERIENCE_LABEL = '12 years shipping software';

/** TODO(Richard): square portrait, at least 800px, in `public/`. While `null` an "RA" initials avatar is shown. */
export const PORTRAIT_URL: string | null = null;

/** Career summary for the About section. */
export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I turn ideas into software that runs in production — and keeps running.',
  "For more than a decade I've built backends, web platforms and internal tools for companies in manufacturing, automotive, energy and e-commerce. Today I'm a software engineer at PhotoSì.",
  'I also launch my own products, so I know what it takes beyond the code: product decisions, design, hosting, privacy. That is what I bring to your project — one person who owns it from first sketch to launch.',
];

/** Stack list grouped for the About section (confirmed in the design guidelines). */
export const STACK_GROUPS: readonly { label: string; items: readonly string[] }[] = [
  { label: 'Backend', items: ['.NET', 'C#', 'Node/Bun', 'NestJS', 'Hono', 'SQL Server', 'PostgreSQL', 'Redis'] },
  { label: 'Frontend', items: ['TypeScript', 'React', 'Astro', 'Next.js', 'Three.js'] },
  { label: 'Infra', items: ['Docker', 'Kubernetes', 'CI/CD', 'Azure', 'AWS', 'Cloudflare', 'Oracle Cloud'] },
];

/** One service offered to clients, with the case studies that prove it. */
export interface Service {
  /** Short service name, also used in structured data. */
  title: string;
  /** One-line description. */
  text: string;
  /** Case studies shown as proof (slug of an own project). */
  proof: readonly { label: string; slug: string }[];
}

/** Services shown on the home page and published in the JSON-LD offer catalog. */
export const SERVICES: readonly Service[] = [
  {
    title: 'SaaS & web apps',
    text: 'Subscriptions, dashboards, analytics, APIs — production-ready and EU-hosted.',
    proof: [{ label: 'trckl.eu', slug: 'trckl' }],
  },
  {
    title: 'E-commerce & 3D configurators',
    text: 'Premium storefronts and real-time 3D product configurators.',
    proof: [
      { label: 'Almonte Originals', slug: 'almonte-originals' },
      { label: 'Rendrixa', slug: 'rendrixa' },
    ],
  },
  {
    title: 'Custom management tools',
    text: 'Apps tailored to how your team or club actually works — roles, offline use, mobile-first.',
    proof: [
      { label: 'Dugout', slug: 'dugout' },
      { label: 'Diamond Scribe', slug: 'diamond-scribe' },
    ],
  },
];

/** Topics Richard is an expert in, published as JSON-LD `knowsAbout`. */
export const KNOWS_ABOUT: readonly string[] = [
  'Software engineering',
  'SaaS development',
  'E-commerce',
  '3D product configurators',
  'Web application development',
  'Backend development',
  'Cloud infrastructure',
  'Privacy-first software',
];

/** Where clients are served, published as JSON-LD `areaServed`. */
export const AREA_SERVED: readonly string[] = ['Italy', 'Europe'];
