<script setup lang="ts">
import { ArrowRight, Check, ChevronLeft, Quote } from 'lucide-vue-next'
import { BRAND } from '~/config/brand'
import {
  CASE_STUDIES,
  CASE_STUDY_SECTORS,
  type CaseStudySector,
} from '~/data/case-studies'

/**
 * Detailed Case Studies & Testimonials view (/casos-de-exito).
 * Includes interactive sector filters, mathematically consistent KPIs
 * (Predicops >98% time reduction, 100% local), and technical links.
 */
const { t } = useI18n()
const siteUrl = useSiteUrl()
const localePath = useLocalePath()

const selectedSector = ref<CaseStudySector>('all')

const filteredStudies = computed(() => {
  if (selectedSector.value === 'all') return CASE_STUDIES
  return CASE_STUDIES.filter((study) => study.sector === selectedSector.value)
})

function sectorCount(sector: CaseStudySector): number {
  if (sector === 'all') return CASE_STUDIES.length
  return CASE_STUDIES.filter((study) => study.sector === sector).length
}

const HIGHLIGHT_INDICES = [0, 1, 2] as const

useSeoMeta({
  title: () => t('seo.caseStudiesTitle'),
  description: () => t('seo.caseStudiesDescription'),
  ogTitle: () => `${t('seo.caseStudiesTitle')} | ${BRAND.legalBrandName}`,
  ogDescription: () => t('seo.caseStudiesDescription'),
  twitterTitle: () => `${t('seo.caseStudiesTitle')} | ${BRAND.legalBrandName}`,
  twitterDescription: () => t('seo.caseStudiesDescription'),
})

useServiceSchema(() => ({
  key: 'case-studies-engineering',
  name: t('seo.caseStudiesTitle'),
  description: t('seo.caseStudiesDescription'),
  serviceType: 'Enterprise Software Deployment and Private AI',
  url: `${siteUrl.value}${localePath('/casos-de-exito')}`,
}))
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
    <!-- Breadcrumb -->
    <nav :aria-label="t('common.breadcrumbLabel')" class="text-sm">
      <ol class="flex flex-wrap items-center gap-1.5 text-[#475569] dark:text-[#94A3B8]">
        <li>
          <NuxtLink
            :to="localePath('/')"
            class="inline-flex items-center gap-1 font-medium transition-colors hover:text-[#1D4ED8] dark:hover:text-[#93C5FD]"
          >
            <ChevronLeft class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ t('common.breadcrumbHome') }}</span>
          </NuxtLink>
        </li>
        <li aria-hidden="true" class="text-[#CBD5E1] dark:text-[#475569]">/</li>
        <li class="font-medium text-[#0F172A] dark:text-[#F8FAFC]" aria-current="page">
          {{ t('seo.caseStudiesTitle') }}
        </li>
      </ol>
    </nav>

    <!-- Header -->
    <header class="mt-6 max-w-3xl">
      <h1
        class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.625rem] lg:leading-tight dark:text-[#F8FAFC]"
      >
        {{ t('caseStudies.pageTitle') }}
      </h1>
      <p class="mt-4 text-base leading-7 text-[#475569] sm:text-lg dark:text-[#94A3B8]">
        {{ t('caseStudies.pageSubtitle') }}
      </p>
    </header>

    <!-- Sector Filters -->
    <div
      class="mt-8 flex flex-wrap gap-2"
      role="group"
      :aria-label="t('caseStudies.filterLabel')"
    >
      <button
        v-for="sector in CASE_STUDY_SECTORS"
        :key="sector"
        type="button"
        :aria-pressed="selectedSector === sector"
        class="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
        :class="
          selectedSector === sector
            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-[#FFFFFF] dark:border-[#2563EB] dark:bg-[#2563EB]'
            : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:text-[#F8FAFC]'
        "
        @click="selectedSector = sector"
      >
        <span>{{ t(`caseStudies.sectors.${sector}`) }}</span>
        <span
          class="rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums leading-none"
          :class="
            selectedSector === sector
              ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]'
              : 'bg-[#F1F5F9] text-[#0F172A] dark:bg-[#161F33] dark:text-[#E2E8F0]'
          "
        >
          {{ sectorCount(sector) }}
        </span>
      </button>
    </div>

    <!-- Case Studies List -->
    <div class="mt-8 space-y-6">
      <article
        v-for="study in filteredStudies"
        :id="study.id"
        :key="study.id"
        class="scroll-mt-24 grid grid-cols-1 gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 lg:grid-cols-12 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <!-- Narrative Column -->
        <div class="lg:col-span-8">
          <UiBaseBadge variant="accent">
            {{ t(`${study.i18nKey}.badge`) }}
          </UiBaseBadge>

          <h2 class="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[1.75rem] dark:text-[#F8FAFC]">
            {{ t(`${study.i18nKey}.pageTitle`) }}
          </h2>

          <p class="mt-3 text-base leading-7 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${study.i18nKey}.narrative`) }}
          </p>

          <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]">
              <p class="text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('landing.caseStudies.challengeLabel') }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${study.i18nKey}.challenge`) }}
              </p>
            </div>
            <div class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]">
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
                {{ t('landing.caseStudies.solutionLabel') }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${study.i18nKey}.solution`) }}
              </p>
            </div>
            <div class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]">
              <p class="text-xs font-semibold tracking-wider text-[#065F46] uppercase dark:text-[#6EE7B7]">
                {{ t('landing.caseStudies.impactLabel') }}
              </p>
              <p class="mt-1.5 text-sm leading-6 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${study.i18nKey}.impact`) }}
              </p>
            </div>
          </div>

          <figure
            class="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#0B1120]/60"
          >
            <div class="flex items-start gap-3">
              <Quote
                class="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                :stroke-width="1.5"
                aria-hidden="true"
              />
              <div>
                <blockquote class="text-sm leading-6 font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ t(`${study.i18nKey}.quote`) }}
                </blockquote>
                <figcaption class="mt-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  {{ t(`${study.i18nKey}.quoteAuthor`) }}
                </figcaption>
              </div>
            </div>
          </figure>
        </div>

        <!-- KPIs + Technical Card Column -->
        <aside class="flex flex-col gap-4 lg:col-span-4">
          <div class="grid grid-cols-2 gap-3">
            <div
              v-for="(kpi, kpiIdx) in study.kpis"
              :key="`${study.id}-kpi-${kpiIdx}`"
              class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]"
            >
              <p class="text-2xl font-bold tracking-tight text-[#1D4ED8] tabular-nums sm:text-3xl dark:text-[#93C5FD]">
                {{ kpi.value }}
              </p>
              <p class="mt-1 text-xs leading-4 font-medium text-[#475569] dark:text-[#94A3B8]">
                {{ t(kpi.labelKey) }}
              </p>
            </div>
          </div>

          <div
            class="flex flex-1 flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#161F33]"
          >
            <p class="text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
              {{ t('caseStudies.highlightBlockLabel') }}
            </p>
            <ul class="mt-3 space-y-2.5 text-sm text-[#0F172A] dark:text-[#E2E8F0]">
              <li
                v-for="idx in HIGHLIGHT_INDICES"
                :key="`${study.id}-hl-${idx}`"
                class="flex items-start gap-2"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#065F46] dark:text-[#6EE7B7]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <span class="leading-5">{{ t(`${study.i18nKey}.highlightItems.${idx}`) }}</span>
              </li>
            </ul>

            <div class="mt-auto pt-5">
              <div class="space-y-2.5 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                <NuxtLink
                  :to="{ path: localePath('/soluciones'), query: { producto: study.productSlug } }"
                  class="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
                >
                  <span>{{ t('caseStudies.viewPlatformSpec') }}</span>
                  <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
                </NuxtLink>

                <NuxtLink
                  :to="{ path: localePath('/diagnostico'), query: { producto: study.productSlug } }"
                  class="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
                >
                  <span>{{ t('caseStudies.requestSimilarDemo') }}</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </aside>
      </article>
    </div>
  </div>
</template>
