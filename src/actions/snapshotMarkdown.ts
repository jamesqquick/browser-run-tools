import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { env } from 'cloudflare:workers';
import type { BrowserBinding } from './types';

export const snapshotMarkdown = defineAction({
  accept: 'form',
  input: z.object({
    url: z.url('Please enter a valid URL (e.g. https://example.com)'),
  }),
  handler: async ({ url }) => {
    // Browser Run's /snapshot quick action returns multiple page formats in a
    // single call. Markdown is opt-in via the `formats` array, and snapshot
    // requires at least two formats — so we request the rendered screenshot
    // alongside the extracted Markdown.
    const res = await (env.BROWSER as unknown as BrowserBinding).quickAction('snapshot', {
      url,
      formats: ['screenshot', 'markdown'],
      gotoOptions: { waitUntil: 'networkidle0', timeout: 30_000 },
    });
    const data = (await res.json()) as {
      result?: { markdown?: string; screenshot?: string };
    };
    return {
      markdown: data.result?.markdown ?? '',
      screenshot: data.result?.screenshot ?? '',
      url,
    };
  },
});
