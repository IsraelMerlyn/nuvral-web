<script setup lang="ts">
/**
 * Fase 1 landing shell placeholder so routing, i18n, theme tokens, and layout
 * validate and prerender cleanly. Replaced by the full 9-section landing page in Fase 2.
 */
const { locale, t } = useI18n()

useSeoMeta({
  title: () => t('seo.homeTitle'),
  description: () => t('seo.homeDescription'),
})

useOrganizationSchema(() => t('seo.homeDescription'))
useWebSiteSchema(
  () => t('seo.homeDescription'),
  () => (locale.value === 'en' ? 'en' : 'es-MX'),
)
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <UiBaseBadge variant="accent" dot>
      {{ t('landing.hero.badge') }}
    </UiBaseBadge>
    <h1 class="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl dark:text-[#F8FAFC]">
      {{ t('landing.hero.title') }}
    </h1>
    <p class="mt-5 max-w-2xl text-lg leading-8 text-[#475569] dark:text-[#94A3B8]">
      {{ t('landing.hero.subtitle') }}
    </p>
  </section>
</template>
