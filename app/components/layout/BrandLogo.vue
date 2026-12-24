<script setup lang="ts">
import { BRAND } from '~/config/brand'

/**
 * Geometric KADRO brand mark + wordmark sourced from config/brand.ts.
 */
interface BrandLogoProps {
  size?: 'sm' | 'md'
}

withDefaults(defineProps<BrandLogoProps>(), {
  size: 'md',
})
</script>

<template>
  <span class="inline-flex items-center gap-2.5 select-none">
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      :class="size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'"
      class="shrink-0"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" class="fill-[#0F172A] dark:fill-[#161F33]" />
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.25"
        class="stroke-[#1E293B] dark:stroke-[#334155]"
        stroke-width="1.5"
      />
      <rect x="10" y="9" width="4" height="18" rx="1.2" fill="#F8FAFC" />
      <path
        d="M15.4 17.6L23.9 9.2C24.3 8.8 24.9 8.8 25.3 9.2L26.2 10.1C26.6 10.5 26.6 11.1 26.2 11.5L19.4 18L26.2 24.5C26.6 24.9 26.6 25.5 26.2 25.9L25.3 26.8C24.9 27.2 24.3 27.2 23.9 26.8L15.4 18.4C15.1 18.2 15.1 17.8 15.4 17.6Z"
        fill="#2563EB"
      />
    </svg>
    <span
      class="font-[var(--font-display)] font-bold tracking-[0.04em] text-[#0F172A] dark:text-[#F8FAFC]"
      :class="size === 'sm' ? 'text-base' : 'text-[1.0625rem]'"
    >
      {{ BRAND.name }}
    </span>
  </span>
</template>
