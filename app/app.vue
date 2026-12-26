<script setup lang="ts">
import { BRAND } from '~/config/brand'

/**
 * Root application shell connecting @nuxtjs/i18n SEO head tags
 * (lang, dir, canonical, hreflang) and default localized Open Graph metadata.
 */
const { locale, t } = useI18n()
const siteUrl = useSiteUrl()
const head = useLocaleHead({
  dir: true,
  lang: true,
  seo: true,
})

const ogImageUrl = computed(() =>
  locale.value === 'en' ? `${siteUrl.value}${BRAND.og.en}` : `${siteUrl.value}${BRAND.og.es}`,
)

useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  link: head.value.link,
  meta: head.value.meta,
}))

useSeoMeta({
  title: () => t('seo.siteTitle'),
  description: () => t('seo.defaultDescription'),
  ogSiteName: BRAND.name,
  ogType: 'website',
  ogImage: () => ogImageUrl.value,
  ogImageWidth: BRAND.og.width,
  ogImageHeight: BRAND.og.height,
  ogImageAlt: () => t('seo.ogImageAlt'),
  twitterCard: 'summary_large_image',
  twitterImage: () => ogImageUrl.value,
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
