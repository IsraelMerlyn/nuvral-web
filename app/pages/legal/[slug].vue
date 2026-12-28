<script setup lang="ts">
import { BRAND } from '~/config/brand'
import { getLegalDocument, isLegalSlug } from '~/data/legal'

/**
 * Dynamic legal document route covering terminos, licencia, privacidad, and cookies.
 * Returns a clean 404 for unknown slugs.
 */
const route = useRoute()
const { t } = useI18n()

const rawSlug = Array.isArray(route.params.slug)
  ? route.params.slug[0] ?? ''
  : String(route.params.slug ?? '')

if (!isLegalSlug(rawSlug)) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Legal document not found',
    fatal: true,
  })
}

const legalDoc = computed(() => getLegalDocument(rawSlug))

useSeoMeta({
  title: () => t(`${legalDoc.value.i18nKey}.title`),
  description: () => t(`${legalDoc.value.i18nKey}.subtitle`),
  ogTitle: () => `${t(`${legalDoc.value.i18nKey}.title`)} | ${BRAND.legalBrandName}`,
  ogDescription: () => t(`${legalDoc.value.i18nKey}.subtitle`),
  twitterTitle: () => `${t(`${legalDoc.value.i18nKey}.title`)} | ${BRAND.legalBrandName}`,
  twitterDescription: () => t(`${legalDoc.value.i18nKey}.subtitle`),
})
</script>

<template>
  <LayoutLegalLayout :document="legalDoc" />
</template>
