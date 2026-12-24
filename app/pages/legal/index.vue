<script setup lang="ts">
/**
 * Clean redirect from /legal (and /en/legal) to the localized Terms & Conditions document.
 */
const localePath = useLocalePath()
const { t } = useI18n()

await navigateTo(localePath('/legal/terminos'), {
  redirectCode: 301,
  replace: true,
})
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-16 text-center">
    <NuxtLink
      :to="localePath('/legal/terminos')"
      class="text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-[#93C5FD]"
    >
      {{ t('legal.docs.terminos.navLabel') }}
    </NuxtLink>
  </div>
</template>
