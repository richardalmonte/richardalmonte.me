/**
 * Client-side contact funnel data and helpers.
 *
 * Powers the 3-step contact & lead-qualification modal: topic selection,
 * adaptive context/timeline picker, and lead classification used to build a
 * pre-filled `mailto:` fallback payload (or a JSON payload once a backend
 * endpoint is configured).
 */

/** A contact topic chosen in step 1 of the funnel. */
export type ContactTopic = 'collaboration' | 'product' | 'advisory' | 'other';

/** A context option keyed by topic. */
export type ContactContext = string;

/** A timeline choice picked in step 2. */
export type ContactTimeline = 'immediately' | '30_days' | '1_3_months' | 'exploring';

/** Classification priority derived from the lead score. */
export type LeadPriority = 'high' | 'medium' | 'low';

/** The structured result of classifying a lead. */
export interface LeadClassification {
  /** Deterministic score between 0 and 100. */
  score: number;
  /** Priority band derived from the score. */
  priority: LeadPriority;
  /** Short human-readable label (e.g. "Collaboration · Within 30 days · Priority: High"). */
  label: string;
}

/** The full lead data captured through the modal. */
export interface ContactLeadData {
  /** Selected topic. */
  topic: ContactTopic;
  /** Selected context option, or the free-text short topic when `topic === 'other'`. */
  context: string;
  /** Selected timeline. */
  timeline: ContactTimeline;
  /** Lead submitter's name. */
  name: string;
  /** Lead submitter's email address. */
  email: string;
  /** Optional company or project name. */
  company?: string;
  /** Optional free-form message. */
  message?: string;
}

/** The payload posted to `CONTACT_ENDPOINT` (or used to build the mailto fallback). */
export interface ContactPayload {
  topic: ContactTopic;
  context: string;
  timeline: ContactTimeline;
  name: string;
  email: string;
  company?: string;
  message?: string;
  priority: LeadPriority;
  score: number;
}

/** Topics offered in step 1, keyed by topic id. */
export const CONTACT_TOPICS: Record<
  ContactTopic,
  { label: string; description: string }
> = {
  collaboration: {
    label: 'Collaborate on a product',
    description: 'Build, ship, or partner on software together.',
  },
  product: {
    label: 'Talk about one of my products',
    description: 'trckl.eu, Almonte Originals, Rendrixa, Dugout, or Diamond Scribe.',
  },
  advisory: {
    label: 'Role or technical advisory',
    description: 'Architecture review, engineering leadership, or a team role.',
  },
  other: {
    label: 'Say hello / something else',
    description: 'A quick question, note, or introduction.',
  },
};

/** Context options keyed by topic. */
export const CONTEXT_OPTIONS: Record<ContactTopic, readonly string[]> = {
  product: ['trckl.eu', 'Almonte Originals', 'Rendrixa', 'Dugout', 'Diamond Scribe'],
  collaboration: [
    'New product / MVP',
    '3D configurator / e-commerce',
    'SaaS / API backend',
    'Team or club tool',
  ],
  advisory: [
    'Architecture / review',
    'Engineering leadership',
    'Full-time / founding role',
    'Short advisory sprint',
  ],
  other: [],
};

/** Timeline choices offered in step 2, keyed by timeline id. */
export const TIMELINES: Record<ContactTimeline, string> = {
  immediately: 'Immediately',
  '30_days': 'Within 30 days',
  '1_3_months': '1–3 months',
  exploring: 'Just exploring',
};

/** Recipient address used in the `mailto:` fallback. */
export const CONTACT_EMAIL = 'hello@richardalmonte.me';

/**
 * Classifies a lead into a deterministic score (0–100), a priority band, and a
 * short label. Scores are topic- and timeline-weighted so serious, time-boxed
 * enquiries rank higher than casual exploration.
 *
 * @param input - Partial lead data with at least `topic` and `timeline`.
 * @returns A `LeadClassification` with score, priority and label.
 */
export function classifyLead(input: { topic: ContactTopic; timeline: ContactTimeline }): LeadClassification {
  const topicWeights: Record<ContactTopic, number> = {
    collaboration: 35,
    product: 30,
    advisory: 30,
    other: 15,
  };
  const timelineWeights: Record<ContactTimeline, number> = {
    immediately: 40,
    '30_days': 30,
    '1_3_months': 15,
    exploring: 5,
  };

  const score = Math.min(100, Math.max(0, topicWeights[input.topic] + timelineWeights[input.timeline]));

  let priority: LeadPriority;
  if (score >= 60) priority = 'high';
  else if (score >= 30) priority = 'medium';
  else priority = 'low';

  const label = `${CONTACT_TOPICS[input.topic].label} · ${TIMELINES[input.timeline]} · Priority: ${priority
    .charAt(0)
    .toUpperCase()
    .slice(0)}${priority.slice(1)}`;

  return { score, priority, label };
}

/**
 * Builds a clean `mailto:` payload (subject, body and full `mailto:` URL) ready
 * for the `hello@richardalmonte.me` recipient.
 *
 * @param data - Lead data captured through the modal.
 * @param email - Recipient email address.
 * @returns `{ subject, body, mailtoUrl }`.
 */
export function buildMailtoPayload(data: ContactLeadData, email: string): { subject: string; body: string; mailtoUrl: string } {
  const { score, priority } = classifyLead({ topic: data.topic, timeline: data.timeline });

  const subject = `New contact: ${data.name} — ${data.topic}`;
  const body = [
    `From: ${data.name} <${data.email}>`,
    ...(data.company ? [`Company / project: ${data.company}`] : []),
    `Topic: ${CONTACT_TOPICS[data.topic].label}`,
    ...(data.context ? [`Context: ${data.context}`] : []),
    `Timeline: ${TIMELINES[data.timeline]}`,
    `Score: ${score} / 100 (${priority})`,
    '',
    'Message:',
    data.message || '(no message)',
    '',
    `Reply to: ${data.email}`,
  ].join('\n');

  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoUrl };
}
