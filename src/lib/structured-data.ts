import {
  BIO_PAGE_URL,
  EMAIL_ADDRESS,
  GITHUB_URL,
  KNOWS_ABOUT,
  LINKEDIN_URL,
  PORTRAIT_URL,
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
  profile: `${SITE_URL}/#profile`,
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

/** The home page as Richard's profile. */
export function profilePageNode(description: string): LdNode {
  return {
    '@type': 'ProfilePage',
    '@id': LD_ID.profile,
    url: SITE_URL,
    name: SITE_NAME,
    description,
    mainEntity: { '@id': LD_ID.person },
    isPartOf: { '@id': LD_ID.website },
    inLanguage: 'en',
  };
}

/** Input for a case study's structured data. */
export interface CaseStudyLd {
  /** Headline of the article (the page title in search results). */
  headline: string;
  title: string;
  description: string;
  /** Root-relative path of the case study page. */
  path: string;
  /** Live product URL, if any. */
  liveUrl?: string;
  /** Root-relative or absolute cover image URL. */
  image?: string;
  stack: readonly string[];
  /** schema.org application category; its presence makes the node a `SoftwareApplication`. */
  applicationCategory?: string;
  /** First publication date of the page. */
  published?: Date;
  /** Last review date of the page. */
  updated?: Date;
}

/** `Article` by Richard about a product node, plus `BreadcrumbList`, for a case study page. */
export function caseStudyNodes(cs: CaseStudyLd): LdNode[] {
  const url = abs(cs.path);
  return [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: cs.headline,
      description: cs.description,
      url,
      mainEntityOfPage: url,
      ...(cs.image ? { image: abs(cs.image) } : {}),
      ...(cs.stack.length > 0 ? { keywords: cs.stack.join(', ') } : {}),
      ...(cs.published ? { datePublished: cs.published.toISOString().slice(0, 10) } : {}),
      ...(cs.updated ? { dateModified: cs.updated.toISOString().slice(0, 10) } : {}),
      author: { '@id': LD_ID.person },
      publisher: { '@id': LD_ID.person },
      about: { '@id': `${url}#work` },
      isPartOf: { '@id': LD_ID.website },
      inLanguage: 'en',
    },
    {
      ...(cs.applicationCategory
        ? { '@type': 'SoftwareApplication', applicationCategory: cs.applicationCategory, operatingSystem: 'Web' }
        : { '@type': 'CreativeWork' }),
      '@id': `${url}#work`,
      name: cs.title,
      url: cs.liveUrl ?? url,
      subjectOf: { '@id': `${url}#article` },
      creator: { '@id': LD_ID.person },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: 'Products', item: abs('/#work') },
        { '@type': 'ListItem', position: 3, name: cs.title, item: url },
      ],
    },
  ];
}
