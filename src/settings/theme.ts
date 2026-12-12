import type { defineThemeConfig } from '@anglefeint/astro-theme/config';
import { music } from './music';

export const theme = {
homeLatestCount: 6,
blogPageSize: 10,
fragments: {
      enabled: true,
      comments: { enabled: true },
    },
comments: {
      enabled: true,
      repo: 'anglefeint/anglefeint-blog',
      repoId: 'R_kgDORTJJlg',
      category: 'Announcements',
      categoryId: 'DIC_kwDORTJJls4C3wr3',
      shareAcrossLocales: true,
      mapping: 'specific',
      term: '',
      number: '',
      strict: '1',
      reactionsEnabled: '1',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'catppuccin_macchiato',
      lang: '',
    },
music
 } satisfies Parameters<typeof defineThemeConfig>[0]['theme'];
