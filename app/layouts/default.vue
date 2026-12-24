<script setup lang="ts">
/**
 * Default Editorial Crisp application layout with accessible skip-link,
 * unified sticky navbar, main landmark, unified footer, and cookie manager.
 */
const { t } = useI18n()
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC]">
    <a
      href="#main-content"
      class="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF] focus:shadow-lg"
    >
      {{ t('common.skipToContent') }}
    </a>

    <LayoutNavbar />

    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>

    <LayoutFooter />

    <LayoutCookieBanner />
  </div>
</template>
