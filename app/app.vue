<script setup lang="ts">
import { BRAND } from '~/config/brand'

/**
 * Root application shell connecting @nuxtjs/i18n SEO head tags
 * (lang, dir, canonical, hreflang), localized Open Graph metadata,
 * and the unified Schema.org @graph (Organization, Person #founder, WebSite).
 */
const { locale, t } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const siteUrl = useSiteUrl()

const head = useLocaleHead({
  dir: true,
  lang: true,
  seo: true,
})

const ogImageUrl = computed(() =>
  locale.value === 'en' ? `${siteUrl.value}${BRAND.og.en}` : `${siteUrl.value}${BRAND.og.es}`,
)

const canonicalOgUrl = computed(() => {
  const cleanPath = route.path === '/' ? '' : route.path.replace(/\/+$/, '')
  return `${siteUrl.value}${cleanPath}`
})

useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  link: head.value.link,
  meta: head.value.meta,
}))

useSeoMeta({
  title: () => t('seo.siteTitle'),
  description: () => t('seo.defaultDescription'),
  ogSiteName: BRAND.legalBrandName,
  ogType: 'website',
  ogUrl: () => canonicalOgUrl.value,
  ogImage: () => ogImageUrl.value,
  ogImageWidth: BRAND.og.width,
  ogImageHeight: BRAND.og.height,
  ogImageAlt: () => t('seo.ogImageAlt'),
  twitterCard: 'summary_large_image',
  twitterImage: () => ogImageUrl.value,
})

useGlobalEntityGraphSchema(() => ({
  description: t('seo.defaultDescription'),
  inLanguage: locale.value === 'en' ? 'en' : 'es-MX',
  founderJobTitle: t('about.founder.schemaJobTitle'),
  founderUrl: `${siteUrl.value}${localePath('/nosotros')}`,
}))
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
