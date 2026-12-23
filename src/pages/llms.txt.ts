import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  ABOUT_PARAGRAPHS,
  EMAIL_ADDRESS,
  EXPERIENCE_LABEL,
  GITHUB_URL,
  LINKEDIN_URL,
  FOCUS_AREAS,
  SITE_JOB_TITLE,
  SITE_NAME,
  SITE_URL,
} from '../config/site';

/** Human-readable label for each project status. */
const STATUS_LABEL = { live: 'live', beta: 'beta', 'in-development': 'in development' } as const;

/** `/llms.txt` (llmstxt.org): a plain Markdown summary of the site for AI assistants. */
export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const own = projects.filter((p) => p.data.ownership === 'own');
  const collabs = projects.filter((p) => p.data.ownership === 'collaboration');

  const projectLine = (p: (typeof projects)[number]): string => {
    const { title, slug, tagline, proves, status, url } = p.data;
    const where = url ? ` — ${url}` : '';
    return `- [${title}](${SITE_URL}/work/${slug}/): ${tagline}${proves ? ` ${proves}` : ''} Status: ${STATUS_LABEL[status]}${where}.`;
  };

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_JOB_TITLE} based in Italy, ${EXPERIENCE_LABEL}. Builds privacy-first SaaS, e-commerce and 3D product experiences end to end — designed, built and hosted in Europe.`,
    '',
    ...ABOUT_PARAGRAPHS.flatMap((p) => [p, '']),
    '## What I build',
    '',
    ...FOCUS_AREAS.map((s) => `- ${s.title}: ${s.text}`),
    '',
    '## Products',
    '',
    ...own.map(projectLine),
    '',
    ...(collabs.length > 0
      ? [
          '## Selected collaborations',
          '',
          ...collabs.map(projectLine),
          '',
        ]
      : []),
    '## Contact',
    '',
    'Open to selected collaborations.',
    '',
    ...(EMAIL_ADDRESS ? [`- Email: ${EMAIL_ADDRESS}`] : []),
    ...(LINKEDIN_URL ? [`- LinkedIn: ${LINKEDIN_URL}`] : []),
    `- GitHub: ${GITHUB_URL}`,
    `- Website: ${SITE_URL}`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
