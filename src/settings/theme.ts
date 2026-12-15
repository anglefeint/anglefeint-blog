import dlIntelligence from './dl-data/intelligence.json';
import dlCypherpunk from './dl-data/cypherpunk.json';
import dlCyberpunk from './dl-data/cyberpunk.json';
import dlCommunistEspionage from './dl-data/communist-espionage.json';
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
music,
dlData: { topics: [dlCypherpunk, dlCyberpunk, dlCommunistEspionage, dlIntelligence ] }
 } satisfies Parameters<typeof defineThemeConfig>[0]['theme'];
