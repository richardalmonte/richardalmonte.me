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

/**
 * Direct contact endpoint. When set (a POST URL), the contact modal submits
 * JSON directly to this URL. When `null`, the modal falls back to a pre-filled
 * `mailto:` link plus copy-to-clipboard until a backend is chosen.
 */
export const CONTACT_ENDPOINT: string | null = null;

/** LinkedIn profile (confirmed). */
export const LINKEDIN_URL: string | null = 'https://www.linkedin.com/in/richardalmonte/';


/** Third proof-strip item: professional software development since September 2014 (LinkedIn). */
export const EXPERIENCE_LABEL = '12 years shipping software';

/** Square portrait, at least 800px, in `public/`. When `null` an "RA" initials avatar is shown. */
export const PORTRAIT_URL: string | null = '/portrait.jpg';

/** Career summary for the About section. */
export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I turn ideas into software that runs in production — and keeps running.',
  'I design, build and run my own products: cookieless link analytics, a 3D engine, tools for sports teams. I own each one from first sketch to production: product decisions, design, code, hosting and privacy.',
  "For more than a decade I've also built backends, web platforms and internal tools for companies in manufacturing, automotive, energy and e-commerce. Today I'm a software engineer at PhotoSì.",
];

/** Stack list grouped for the About section (confirmed in the design guidelines). */
export const STACK_GROUPS: readonly { label: string; items: readonly string[] }[] = [
  { label: 'Backend', items: ['.NET', 'C#', 'Node/Bun', 'NestJS', 'Hono', 'SQL Server', 'PostgreSQL', 'Redis'] },
  { label: 'Frontend', items: ['TypeScript', 'React', 'Astro', 'Next.js', 'Three.js'] },
  { label: 'Infra', items: ['Docker', 'Kubernetes', 'CI/CD', 'Azure', 'AWS', 'Cloudflare', 'Oracle Cloud'] },
];

/** One kind of product Richard builds, with the projects that show it. */
export interface FocusArea {
  /** Short name of the area. */
  title: string;
  /** One-line description. */
  text: string;
  /** Projects shown as examples (slug of an own project). */
  proof: readonly { label: string; slug: string }[];
}

/** Product areas shown on the home page and in `llms.txt`. */
export const FOCUS_AREAS: readonly FocusArea[] = [
  {
    title: 'Privacy-first SaaS',
    text: 'Subscriptions, dashboards, analytics and APIs, hosted in the EU.',
    proof: [{ label: 'trckl.eu', slug: 'trckl' }],
  },
  {
    title: 'E-commerce & 3D configurators',
    text: 'Storefronts where customers design the product themselves, in real-time 3D.',
    proof: [
      { label: 'Almonte Originals', slug: 'almonte-originals' },
      { label: 'Rendrixa', slug: 'rendrixa' },
    ],
  },
  {
    title: 'Tools for teams and clubs',
    text: 'Attendance, rosters and scorekeeping, built around real roles and rules.',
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


