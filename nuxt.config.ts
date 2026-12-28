import tailwindcss from '@tailwindcss/vite'
import { normalizeSiteUrl } from './app/config/brand'

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
// Official apex canonical domain (sanitized strictly to prevent malformed env values).
const siteUrl = normalizeSiteUrl(env?.NUXT_PUBLIC_SITE_URL)
const zarazAnalyticsPurposeId = env?.NUXT_PUBLIC_ZARAZ_ANALYTICS_PURPOSE_ID?.trim() || ''
const zarazMarketingPurposeId = env?.NUXT_PUBLIC_ZARAZ_MARKETING_PURPOSE_ID?.trim() || ''

/**
 * Nuxt 4 configuration for Nuvral corporate web platform.
 * Tuned for Core Web Vitals 99-100: inlined critical CSS, trimmed self-hosted
 * latin fonts with h1 display preload, interaction-only link prefetching,
 * zero-FOUC color mode, and complete static site generation (SSG).
 */
export default defineNuxtConfig({
  modules: ['@nuxt/fonts', '@nuxtjs/i18n', '@nuxtjs/color-mode', '@nuxtjs/seo'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      siteUrl,
      zarazAnalyticsPurposeId,
      zarazMarketingPurposeId,
    },
  },

  css: ['~/assets/css/main.css'],

  features: {
    // Inline compiled stylesheets directly into SSG HTML to eliminate render-blocking CSS requests.
    inlineStyles: true,
  },

  experimental: {
    defaults: {
      nuxtLink: {
        // Prevent cold-load prefetch storms of secondary route chunks on mobile connections.
        prefetchOn: {
          visibility: false,
          interaction: true,
        },
      },
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  fonts: {
    defaults: {
      styles: ['normal'],
      subsets: ['latin'],
    },
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [600, 700], preload: true },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
    ],
  },

  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
    storageKey: 'nuvral-color-mode',
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    langDir: 'locales',
    detectBrowserLanguage: false,
    locales: [
      { code: 'es', language: 'es-MX', name: 'ES', file: 'es.json' },
      { code: 'en', language: 'en', name: 'EN', file: 'en.json' },
    ],
  },

  site: {
    url: siteUrl,
    name: 'Nuvral Software',
    description:
      'Nuvral Software (Nuvral): estudio mexicano de ingeniería de software B2B, aplicaciones móviles, sistemas offline-first e IA privada desde Oaxaca, México.',
    defaultLocale: 'es-MX',
  },

  // Sub-module tuning: JSON-LD is injected cleanly via useSeoSchema.ts,
  // OG covers are static 1200x630 PNG assets in public/.
  ogImage: { enabled: false },
  schemaOrg: { enabled: false },
  linkChecker: { enabled: false },
  aiReady: { enabled: false },
  skewProtection: false,
  sitemap: {
    enabled: true,
    autoLastmod: true,
    xsl: false,
  },
  robots: {
    enabled: true,
    allow: ['/'],
  },

  app: {
    head: {
      meta: [
        { name: 'color-scheme', content: 'light dark' },
        { name: 'theme-color', content: '#F8FAFC', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0B1120', media: '(prefers-color-scheme: dark)' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/brand/nuvral_icon_N.png' },
        { rel: 'apple-touch-icon', href: '/brand/nuvral_icon_N.png' },
      ],
    },
  },

  // Complete static site generation (SSG) for all Spanish and English routes.
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/soluciones',
        '/casos-de-exito',
        '/diagnostico',
        '/nosotros',
        '/legal/terminos',
        '/legal/licencia',
        '/legal/privacidad',
        '/legal/cookies',
        '/en',
        '/en/soluciones',
        '/en/casos-de-exito',
        '/en/diagnostico',
        '/en/nosotros',
        '/en/legal/terminos',
        '/en/legal/licencia',
        '/en/legal/privacidad',
        '/en/legal/cookies',
        '/sitemap.xml',
        '/robots.txt',
      ],
    },
  },
})
