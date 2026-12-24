import tailwindcss from '@tailwindcss/vite'

/**
 * Nuxt 4 configuration for Nuvral corporate web platform.
 * Uses Tailwind CSS v4 via Vite plugin, self-hosted fonts with @nuxt/fonts,
 * real bilingual routing (es-MX default / en), zero-FOUC color mode,
 * and technical SEO with static prerendering.
 */
export default defineNuxtConfig({
  modules: ['@nuxt/fonts', '@nuxtjs/i18n', '@nuxtjs/color-mode', '@nuxtjs/seo'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [500, 600, 700, 800] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },

  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
    storageKey: 'nuvral-color-mode',
  },

  i18n: {
    baseUrl: 'https://nuvral.mx',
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
    url: 'https://nuvral.mx',
    name: 'Nuvral',
    description:
      'Ingeniería de software e inteligencia artificial local para gobierno, salud, cumplimiento laboral y comercio.',
    defaultLocale: 'es-MX',
  },

  // Sub-module tuning: JSON-LD is injected cleanly via useSeoSchema.ts,
  // OG covers are static 1200x630 assets (SVG placeholders documented for PNG swap).
  ogImage: { enabled: false },
  schemaOrg: { enabled: false },
  linkChecker: { enabled: false },
  aiReady: { enabled: false },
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
        '/legal/terminos',
        '/legal/licencia',
        '/legal/privacidad',
        '/legal/cookies',
        '/en',
        '/en/soluciones',
        '/en/casos-de-exito',
        '/en/diagnostico',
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
