import {
  AREA_SERVED,
  BIO_PAGE_URL,
  EMAIL_ADDRESS,
  GITHUB_URL,
  KNOWS_ABOUT,
  LINKEDIN_URL,
  PORTRAIT_URL,
  SERVICES,
  SITE_JOB_TITLE,
  SITE_NAME,
  SITE_URL,
} from '../config/site';

/** A schema.org node inside the page `@graph`. */
export type LdNode = Record<string, unknown>;

/** Stable node identifiers, so pages can reference each other's entities. */
export const LD_ID = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  service: `${SITE_URL}/#service`,
} as const;

/** Absolute URL on the canonical origin. */
const abs = (path: string): string => new URL(path, SITE_URL).href;

/** Richard as a `Person`, present on every page. */
export function personNode(): LdNode {
  return {
    '@type': 'Person',
    '@id': LD_ID.person,
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle: SITE_JOB_TITLE,
    ...(PORTRAIT_URL ? { image: abs(PORTRAIT_URL) } : {}),
    ...(EMAIL_ADDRESS ? { email: `mailto:${EMAIL_ADDRESS}` } : {}),
    homeLocation: { '@type': 'Country', name: 'Italy' },
    knowsAbout: KNOWS_ABOUT,
    sameAs: [GITHUB_URL, ...(LINKEDIN_URL ? [LINKEDIN_URL] : []), BIO_PAGE_URL],
  };
}

/** The site itself, present on every page. */
export function websiteNode(): LdNode {
  return {
    '@type': 'WebSite',
    '@id': LD_ID.website,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'en',
    publisher: { '@id': LD_ID.person },
  };
}

/** Freelance services with their offer catalog (home page). */
export function professionalServiceNode(description: string): LdNode {
  return {
    '@type': 'ProfessionalService',
    '@id': LD_ID.service,
    name: `${SITE_NAME} — software development`,
    url: SITE_URL,
    description,
    image: abs('/og.jpg'),
    founder: { '@id': LD_ID.person },
    ...(EMAIL_ADDRESS ? { email: `mailto:${EMAIL_ADDRESS}` } : {}),
    areaServed: AREA_SERVED.map((name) => ({ '@type': 'Place', name })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text, provider: { '@id': LD_ID.person } },
      })),
    },
  };
}

/** Input for a case study's structured data. */
export interface CaseStudyLd {
  title: string;
  description: string;
  /** Root-relative path of the case study page. */
  path: string;
  /** Live product URL, if any. */
  liveUrl?: string;
  /** Root-relative or absolute cover image URL. */
  image?: string;
  stack: readonly string[];
}

/** `CreativeWork` plus `BreadcrumbList` for a case study page. */
export function caseStudyNodes(cs: CaseStudyLd): LdNode[] {
  const url = abs(cs.path);
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      name: cs.title,
      description: cs.description,
      url,
      ...(cs.liveUrl ? { sameAs: cs.liveUrl } : {}),
      ...(cs.image ? { image: abs(cs.image) } : {}),
      ...(cs.stack.length > 0 ? { keywords: cs.stack.join(', ') } : {}),
      creator: { '@id': LD_ID.person },
      isPartOf: { '@id': LD_ID.website },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: 'Work', item: abs('/#work') },
        { '@type': 'ListItem', position: 3, name: cs.title, item: url },
      ],
    },
  ];
}
