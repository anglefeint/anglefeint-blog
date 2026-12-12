import type { defineThemeConfig } from '@anglefeint/astro-theme/config';

export const social = {
    links: [
      { href: 'https://x.com/anglefeint', label: 'X', icon: 'twitter' },
      { href: 'https://mastodon.social/@anglefeint', label: 'Mastodon', icon: 'mastodon', rel: 'me' },
      { href: 'https://github.com/anglefeint', label: 'GitHub', icon: 'github' },
    ],
   } satisfies Parameters<typeof defineThemeConfig>[0]['social'];
