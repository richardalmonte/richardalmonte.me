/** UTM parameters appended to every outbound project link. */
const UTM = {
  utm_source: 'richardalmonte.me',
  utm_medium: 'referral',
  utm_campaign: 'portfolio',
} as const;

/** Returns `url` with the portfolio UTM parameters added. */
export function withUtm(url: string): string {
  const out = new URL(url);
  for (const [key, value] of Object.entries(UTM)) out.searchParams.set(key, value);
  return out.toString();
}
