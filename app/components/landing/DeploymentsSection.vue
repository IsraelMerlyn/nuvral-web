<script setup lang="ts">
import { ArrowRight, Cloud, HardDrive, Server } from 'lucide-vue-next'
import type { Component } from 'vue'
import {
  DEPLOYMENT_OPTIONS,
  ONBOARDING_STEPS,
  type DeploymentIconKey,
} from '~/data/technologies'

/**
 * Deployment modalities paired with the three-step horizontal onboarding roadmap.
 */
const { t } = useI18n()
const localePath = useLocalePath()

const iconMap: Record<DeploymentIconKey, Component> = {
  cloud: Cloud,
  server: Server,
  'hard-drive': HardDrive,
}
</script>

<template>
  <section id="implementaciones" class="scroll-mt-20 py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2
          class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.deployments.title') }}
        </h2>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <article
          v-for="option in DEPLOYMENT_OPTIONS"
          :key="option.id"
          class="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <component :is="iconMap[option.icon]" class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <UiBaseBadge variant="accent">
              {{ t(`${option.i18nKey}.badge`) }}
            </UiBaseBadge>
          </div>

          <h3 class="mt-4 text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t(`${option.i18nKey}.title`) }}
          </h3>
          <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${option.i18nKey}.description`) }}
          </p>
        </article>
      </div>

      <!-- Horizontal 3-step onboarding roadmap -->
      <div
        class="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('landing.deployments.onboardingTitle') }}
        </p>

        <ol class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <li
            v-for="step in ONBOARDING_STEPS"
            :key="step.number"
            class="flex items-start gap-4"
          >
            <span
              class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-sm font-bold text-[#1E3A8A] tabular-nums dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]"
            >
              {{ step.number }}
            </span>
            <div>
              <h3 class="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t(`${step.i18nKey}.title`) }}
              </h3>
              <p class="mt-1 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
                {{ t(`${step.i18nKey}.description`) }}
              </p>
            </div>
          </li>
        </ol>

        <div
          class="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center dark:border-[#1E293B]"
        >
          <p class="text-xs leading-5 text-[#475569] sm:text-sm dark:text-[#94A3B8]">
            {{ t('landing.deployments.methodologyNote') }}
          </p>
          <NuxtLink
            :to="localePath('/nosotros')"
            class="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
          >
            <span>{{ t('landing.deployments.methodologyCta') }}</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
