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

/**
 * TODO(Richard): contact email address. Must be a plain `mailto:` target.
 * While `null` the contact block shows a visible placeholder instead of a link.
 */
export const EMAIL_ADDRESS: string | null = null;

/** TODO(Richard): LinkedIn profile URL. While `null`, no LinkedIn link is rendered. */
export const LINKEDIN_URL: string | null = null;

/** TODO(Richard): LEAM Systems website. While `null`, the Collaborations card is not a link. */
export const LEAM_URL: string | null = null;

/** TODO(Richard): confirm years of experience, e.g. "10+ years in software". Third proof-strip item. */
export const EXPERIENCE_LABEL = 'TODO(Richard): years of experience, e.g. "10+ years in software"';

/** TODO(Richard): square portrait, at least 800px, in `public/`. While `null` an "RA" initials avatar is shown. */
export const PORTRAIT_URL: string | null = null;

/** TODO(Richard): career summary. Draft placeholder from the design guidelines, split in two paragraphs. */
export const ABOUT_PARAGRAPHS: readonly string[] = [
  'Senior software engineer with a background in .NET and cloud-native systems.',
  'Alongside my day job I design and ship my own products.',
];

/** Stack list grouped for the About section (confirmed in the design guidelines). */
export const STACK_GROUPS: readonly { label: string; items: readonly string[] }[] = [
  { label: 'Backend', items: ['.NET', 'C#', 'Node/Bun', 'Hono', 'PostgreSQL', 'Redis'] },
  { label: 'Frontend', items: ['TypeScript', 'React', 'Astro', 'Next.js', 'Three.js'] },
  { label: 'Infra', items: ['Docker', 'Kubernetes', 'CI/CD', 'Cloudflare', 'Oracle Cloud'] },
];
