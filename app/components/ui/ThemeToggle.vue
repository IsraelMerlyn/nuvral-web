<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'

/**
 * Accessible Light/Dark theme toggle synced with @nuxtjs/color-mode.
 * Uses a fixed-size ClientOnly fallback to prevent hydration mismatch and CLS.
 */
const colorMode = useColorMode()
const { t } = useI18n()

const isDark = computed(() => colorMode.value === 'dark')

const toggleLabel = computed(() =>
  isDark.value ? t('common.toggleLight') : t('common.toggleDark'),
)

function toggleTheme(): void {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <button
      type="button"
      class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:text-[#F8FAFC]"
      :aria-label="toggleLabel"
      :aria-pressed="isDark"
      @click="toggleTheme"
    >
      <Sun v-if="isDark" class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
      <Moon v-else class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
    </button>
    <template #fallback>
      <span
        class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#111827]"
        aria-hidden="true"
      />
    </template>
  </ClientOnly>
</template>
