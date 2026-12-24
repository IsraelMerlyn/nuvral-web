<script setup lang="ts">
import { ArrowRight, ShieldCheck } from 'lucide-vue-next'

/**
 * Primary Hero section containing the unique <h1> landmark of the landing page.
 */
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="relative overflow-x-clip">
    <div
      class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24"
    >
      <div class="lg:col-span-6">
        <UiBaseBadge variant="accent" dot>
          {{ t('landing.hero.badge') }}
        </UiBaseBadge>

        <h1
          class="mt-5 text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.125rem] lg:leading-[1.08] dark:text-[#F8FAFC]"
        >
          {{ t('landing.hero.title') }}
        </h1>

        <p
          class="mt-5 max-w-xl text-base leading-7 text-[#475569] sm:text-lg sm:leading-8 dark:text-[#94A3B8]"
        >
          {{ t('landing.hero.subtitle') }}
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <NuxtLink
            :to="localePath('/diagnostico')"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 text-sm font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
          >
            <span>{{ t('landing.hero.primaryCta') }}</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>

          <a
            href="#productos"
            class="inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#334155] dark:hover:bg-[#161F33]"
          >
            {{ t('landing.hero.secondaryCta') }}
          </a>
        </div>

        <div class="mt-7 flex items-start gap-2 text-xs leading-5 text-[#475569] sm:text-sm dark:text-[#94A3B8]">
          <ShieldCheck
            class="mt-0.5 h-4 w-4 shrink-0 text-[#065F46] dark:text-[#6EE7B7]"
            :stroke-width="1.5"
            aria-hidden="true"
          />
          <span>{{ t('landing.hero.trustLine') }}</span>
        </div>
      </div>

      <div class="lg:col-span-6">
        <LandingAiArchitectureCard />
      </div>
    </div>
  </section>
</template>
