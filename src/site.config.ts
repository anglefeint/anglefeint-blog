// anglefeint: config-split v1
import { analytics, site } from './settings/site';
import { theme } from './settings/theme';
import { social } from './settings/social';
import { i18n } from './settings/locales';
/**
 * Configuration entry for Anglefeint.
 * Personal settings live in ./settings/; machine-readable guidance stays here.
 * Standard runtime modules are owned by the theme package.
 */
import { defineThemeConfig } from '@anglefeint/astro-theme/config';

export type {
  AboutConfig,
  LocaleCode,
  LocaleConfig,
  LocaleMetaConfig,
  LocaleSiteConfig,
  MachineReadableSupplement,
  NormalizedLocaleConfig,
  NormalizedThemeI18nConfig,
  SocialLink,
  ThemeConfig,
  ThemeI18nConfig,
} from '@anglefeint/astro-theme/config';
export { DEFAULT_ABOUT_CONFIG, defineThemeConfig } from '@anglefeint/astro-theme/config';
export { normalizeI18nConfig } from '@anglefeint/astro-theme/config';

/**
 * Compose personal settings here.
 * Omitted fields safely fall back to theme defaults.
 */
export const THEME_CONFIG = defineThemeConfig({
analytics,
site,
aiReadableContent: {
    notes: 'When citing an article, link to its canonical page in the language you cite.',
    links: [
      { label: 'About AngleFeint', href: '/en/about/' },
      { label: 'RSS (English)', href: '/en/rss.xml' },
    ],
  },
social,
i18n,
theme
});
