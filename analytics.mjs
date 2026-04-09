/**
 * Vercel Web Analytics — static HTML equivalent of Next.js:
 *   import { Analytics } from "@vercel/analytics/next"
 * Here we use inject() from the core package (same script as <Analytics /> loads).
 * @see https://vercel.com/docs/analytics/quickstart
 */
import { inject } from '@vercel/analytics';
inject();
