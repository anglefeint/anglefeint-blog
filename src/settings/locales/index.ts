import type { defineThemeConfig } from '@anglefeint/astro-theme/config';
import { locale as locale0 } from './en';
import { locale as locale1 } from './ja';
import { locale as locale2 } from './ko';
import { locale as locale3 } from './es';
import { locale as locale4 } from './zh';
import { locale as locale5 } from './pt-br';
import { locale as locale6 } from './de';
import { locale as locale7 } from './ru';
import { locale as locale8 } from './zh-hant';

export const i18n = {
defaultLocale: 'en',
routing: {
      defaultLocalePrefix: 'never',
    },
locales: {
"en": locale0,
"ja": locale1,
"ko": locale2,
"es": locale3,
"zh": locale4,
"pt-br": locale5,
"de": locale6,
"ru": locale7,
"zh-hant": locale8
}
 } satisfies Parameters<typeof defineThemeConfig>[0]['i18n'];
