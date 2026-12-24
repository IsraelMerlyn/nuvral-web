<script setup lang="ts">
import { ArrowRight, ShieldCheck } from 'lucide-vue-next'
import { CASE_STUDIES } from '~/data/case-studies'

/**
 * Production case studies section featuring the PREDICOPS POA audit comparison
 * panel above the two secondary clinical and offline retail cards.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const caseStudiesPath = computed(() => localePath('/casos-de-exito'))

const featuredCase = computed(() => CASE_STUDIES.find((item) => item.featured))
const secondaryCases = computed(() => CASE_STUDIES.filter((item) => !item.featured))
</script>

<template>
  <section id="casos" class="scroll-mt-20 py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2
          class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.caseStudies.title') }}
        </h2>
      </div>

      <!-- Featured Case Study: PREDICOPS -->
      <article
        v-if="featuredCase"
        class="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 lg:grid-cols-12 lg:items-center dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <div class="lg:col-span-7">
          <UiBaseBadge variant="accent">
            {{ t(`${featuredCase.i18nKey}.badge`) }}
          </UiBaseBadge>

          <h3
            class="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[1.75rem] sm:leading-tight dark:text-[#F8FAFC]"
          >
            {{ t(`${featuredCase.i18nKey}.landingTitle`) }}
          </h3>

          <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <p class="text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('landing.caseStudies.challengeLabel') }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${featuredCase.i18nKey}.challenge`) }}
              </p>
            </div>
            <div>
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
                {{ t('landing.caseStudies.solutionWithProduct', { product: 'PREDICOPS' }) }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${featuredCase.i18nKey}.solution`) }}
              </p>
            </div>
            <div>
              <p class="text-xs font-semibold tracking-wider text-[#065F46] uppercase dark:text-[#6EE7B7]">
                {{ t('landing.caseStudies.impactLabel') }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${featuredCase.i18nKey}.impact`) }}
              </p>
            </div>
          </div>

          <div class="mt-7">
            <NuxtLink
              :to="`${caseStudiesPath}#${featuredCase.id}`"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('common.viewFullCase') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>

        <!-- Visual Comparison Panel -->
        <div
          v-if="featuredCase.comparison"
          class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-5 dark:border-[#1E293B] dark:bg-[#161F33]"
        >
          <div class="flex items-baseline justify-between gap-2">
            <p class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t('landing.caseStudies.comparison.title') }}
            </p>
            <span class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              {{ t('landing.caseStudies.comparison.subtitle') }}
            </span>
          </div>

          <div class="mt-6 space-y-5">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs font-medium">
                <span class="text-[#475569] dark:text-[#94A3B8]">
                  {{ t('landing.caseStudies.comparison.manualLabel') }}
                </span>
                <span class="font-semibold text-[#0F172A] tabular-nums dark:text-[#F8FAFC]">
                  {{ t('landing.caseStudies.comparison.manualDuration') }}
                </span>
              </div>
              <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E293B]">
                <div
                  class="h-full rounded-full bg-[#64748B]"
                  :style="{ width: `${featuredCase.comparison.manualBarPercent}%` }"
                />
              </div>
            </div>

            <div
              class="rounded-xl border border-[#BFDBFE] bg-[#FFFFFF] p-4 dark:border-[#1E3A8A]/70 dark:bg-[#111827]"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ t('landing.caseStudies.comparison.automatedLabel') }}
                </span>
                <UiBaseBadge variant="status" class="tabular-nums">
                  {{ featuredCase.comparison.automatedDurationValue }}
                </UiBaseBadge>
              </div>
              <div class="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFF6FF] dark:bg-[rgba(30,58,138,0.35)]">
                <div
                  class="h-full rounded-full bg-[#1D4ED8] dark:bg-[#2563EB]"
                  :style="{ width: `${featuredCase.comparison.automatedBarPercent}%` }"
                />
              </div>
              <div class="mt-3 flex items-start gap-2 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
                <ShieldCheck
                  class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#065F46] dark:text-[#6EE7B7]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <span>{{ t('landing.caseStudies.comparison.note') }}</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Secondary Case Studies Grid -->
      <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article
          v-for="item in secondaryCases"
          :key="item.id"
          class="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] sm:p-7 dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <UiBaseBadge variant="accent">
            {{ t(`${item.i18nKey}.badge`) }}
          </UiBaseBadge>

          <h3 class="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t(`${item.i18nKey}.landingTitle`) }}
          </h3>

          <dl class="mt-5 space-y-3 text-sm leading-6">
            <div>
              <dt class="inline font-semibold text-[#475569] dark:text-[#94A3B8]">
                {{ t('landing.caseStudies.challengeLabel') }}:
              </dt>
              <dd class="ml-1 inline text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${item.i18nKey}.challenge`) }}
              </dd>
            </div>
            <div>
              <dt class="inline font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                {{ t('landing.caseStudies.solutionLabel') }}:
              </dt>
              <dd class="ml-1 inline text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${item.i18nKey}.solution`) }}
              </dd>
            </div>
            <div>
              <dt class="inline font-semibold text-[#065F46] dark:text-[#6EE7B7]">
                {{ t('landing.caseStudies.impactLabel') }}:
              </dt>
              <dd class="ml-1 inline text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${item.i18nKey}.impact`) }}
              </dd>
            </div>
          </dl>

          <div class="mt-auto pt-6">
            <NuxtLink
              :to="`${caseStudiesPath}#${item.id}`"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('common.viewFullCase') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
