<script setup lang="ts">
import { BRAND } from '~/config/brand'

/**
 * Official Nuvral brand mark with editorial Light/Dark mode treatment.
 * - Light Mode renders the optimized horizontal wordmark (nuvral_logo_horizontal.webp + PNG fallback).
 * - Dark Mode avoids destructive CSS filters on the dark-ink PNG wordmark: it renders the
 *   official N isotipo inside a crisp light surface badge beside an accessible typographic wordmark.
 */
interface BrandLogoProps {
  size?: 'sm' | 'md'
  priority?: boolean
}

const props = withDefaults(defineProps<BrandLogoProps>(), {
  size: 'md',
  priority: false,
})

const horizontalWidth = computed(() => (props.size === 'sm' ? 119 : 132))
const horizontalHeight = computed(() => (props.size === 'sm' ? 36 : 40))
const iconWidth = computed(() => (props.size === 'sm' ? 30 : 34))
const iconHeight = computed(() => (props.size === 'sm' ? 18 : 21))
</script>

<template>
  <span class="inline-flex shrink-0 items-center select-none">
    <!-- Light Mode: official horizontal lockup -->
    <picture class="dark:hidden">
      <source :srcset="BRAND.logoHorizontalWebp" type="image/webp">
      <img
        :src="BRAND.logoHorizontal"
        :alt="BRAND.name"
        :width="horizontalWidth"
        :height="horizontalHeight"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined"
        decoding="async"
        class="block shrink-0 object-contain"
        :class="size === 'sm' ? 'h-9 w-[119px]' : 'h-10 w-[132px]'"
      >
    </picture>

    <!-- Dark Mode: official N isotipo in crisp light chip + editorial wordmark -->
    <span class="hidden items-center gap-2.5 dark:inline-flex">
      <span
        class="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] ring-1 ring-[#334155]"
        :class="size === 'sm' ? 'px-1.5 py-1' : 'px-1.5 py-1.5'"
      >
        <picture>
          <source :srcset="BRAND.logoIconWebp" type="image/webp">
          <img
            :src="BRAND.logoIcon"
            alt=""
            :width="iconWidth"
            :height="iconHeight"
            :loading="priority ? 'eager' : 'lazy'"
            :fetchpriority="priority ? 'high' : undefined"
            decoding="async"
            aria-hidden="true"
            class="block object-contain"
            :class="size === 'sm' ? 'h-[18px] w-[30px]' : 'h-[21px] w-[34px]'"
          >
        </picture>
      </span>
      <span class="flex flex-col leading-none">
        <span
          class="font-[var(--font-display)] font-bold tracking-tight text-[#F8FAFC]"
          :class="size === 'sm' ? 'text-base' : 'text-lg'"
        >
          {{ BRAND.name }}
        </span>
        <span class="mt-0.5 text-[9px] font-semibold tracking-[0.22em] text-[#60A5FA] uppercase">
          SOFTWARE
        </span>
      </span>
    </span>
  </span>
</template>
