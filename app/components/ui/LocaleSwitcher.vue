<script setup lang="ts">
/**
 * Segmented ES | EN locale switcher powered by @nuxtjs/i18n routing.
 */
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const esPath = computed(() => switchLocalePath('es') || '/')
const enPath = computed(() => switchLocalePath('en') || '/en')
</script>

<template>
  <div
    class="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] p-0.5 text-xs font-semibold dark:border-[#1E293B] dark:bg-[#161F33]"
    role="group"
    :aria-label="t('common.languageSwitcherLabel')"
  >
    <NuxtLink
      :to="esPath"
      class="rounded-md px-2 py-1 leading-none transition-colors"
      :class="
        locale === 'es'
          ? 'bg-[#FFFFFF] text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.06)] dark:bg-[#111827] dark:text-[#F8FAFC]'
          : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
      "
      :aria-current="locale === 'es' ? 'true' : undefined"
      :aria-label="t('common.switchToEs')"
    >
      ES
    </NuxtLink>
    <NuxtLink
      :to="enPath"
      class="rounded-md px-2 py-1 leading-none transition-colors"
      :class="
        locale === 'en'
          ? 'bg-[#FFFFFF] text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.06)] dark:bg-[#111827] dark:text-[#F8FAFC]'
          : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
      "
      :aria-current="locale === 'en' ? 'true' : undefined"
      :aria-label="t('common.switchToEn')"
    >
      EN
    </NuxtLink>
  </div>
</template>
