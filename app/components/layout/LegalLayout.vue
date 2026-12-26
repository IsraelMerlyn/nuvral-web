<script setup lang="ts">
import {
  ArrowRight,
  ChevronLeft,
  FileText,
  Mail,
  Printer,
  Scale,
} from 'lucide-vue-next'
import { BRAND } from '~/config/brand'
import { LEGAL_DOCUMENTS, type LegalDocumentMeta } from '~/data/legal'

/**
 * Three-column B2B Legal Center layout with sticky navigation, native
 * IntersectionObserver Scrollspy table of contents, and editorial PDF print mode.
 */
interface LegalLayoutProps {
  document: LegalDocumentMeta
}

const props = defineProps<LegalLayoutProps>()

const { locale, t, te } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const activeClauseId = ref<string>(props.document.sectionIds[0] ?? '')
let tocObserver: IntersectionObserver | null = null
const visibleClauses = new Set<string>()

function disconnectTocObserver(): void {
  if (tocObserver) {
    tocObserver.disconnect()
    tocObserver = null
  }
  visibleClauses.clear()
}

function setupTocObserver(): void {
  if (!import.meta.client) return
  disconnectTocObserver()

  const ids = props.document.sectionIds
  activeClauseId.value = ids[0] ?? ''

  tocObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.id
        if (entry.isIntersecting) {
          visibleClauses.add(id)
        } else {
          visibleClauses.delete(id)
        }
      }

      const firstVisible = ids.find((id) => visibleClauses.has(id))
      if (firstVisible) {
        activeClauseId.value = firstVisible
      }
    },
    {
      rootMargin: '-18% 0px -65% 0px',
      threshold: 0,
    },
  )

  for (const id of ids) {
    const el = document.getElementById(id)
    if (el) tocObserver.observe(el)
  }
}

function getParagraphs(sectionId: string): string[] {
  const result: string[] = []
  for (let i = 0; i < 6; i += 1) {
    const key = `${props.document.i18nKey}.sections.${sectionId}.paragraphs.${i}`
    if (te(key)) {
      result.push(t(key))
    } else {
      break
    }
  }
  return result
}

function handlePrint(): void {
  if (import.meta.client) {
    window.print()
  }
}

onMounted(() => {
  void nextTick(setupTocObserver)
})

onUnmounted(() => {
  disconnectTocObserver()
})

watch(
  [() => props.document.slug, locale, () => route.path],
  () => {
    void nextTick(setupTocObserver)
  },
)
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 print:max-w-none print:p-0">
    <!-- Breadcrumb -->
    <nav :aria-label="t('common.breadcrumbLabel')" class="no-print mb-6 text-sm">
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
        <li>{{ t('seo.legalTitle') }}</li>
        <li aria-hidden="true" class="text-[#CBD5E1] dark:text-[#475569]">/</li>
        <li class="font-medium text-[#0F172A] dark:text-[#F8FAFC]" aria-current="page">
          {{ t(`${document.i18nKey}.navLabel`) }}
        </li>
      </ol>
    </nav>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 print:block">
      <!-- Left Sticky Column: Legal Documents Menu + Compliance -->
      <aside class="no-print space-y-5 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
        <div
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <p class="px-2.5 text-[11px] font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
            {{ t('legal.navTitle') }}
          </p>
          <nav class="mt-3 flex flex-col gap-1" :aria-label="t('legal.navTitle')">
            <NuxtLink
              v-for="doc in LEGAL_DOCUMENTS"
              :key="doc.slug"
              :to="localePath(`/legal/${doc.slug}`)"
              class="rounded-lg border-l-2 px-3 py-2 text-sm transition-colors"
              :class="
                doc.slug === document.slug
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] font-semibold text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
                  : 'border-transparent font-medium text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#161F33] dark:hover:text-[#F8FAFC]'
              "
              :aria-current="doc.slug === document.slug ? 'page' : undefined"
            >
              {{ t(`${doc.i18nKey}.navLabel`) }}
            </NuxtLink>
          </nav>
        </div>

        <div
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <Scale class="h-4 w-4" :stroke-width="1.5" />
          </span>
          <h2 class="mt-3 text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t('legal.complianceTitle') }}
          </h2>
          <p class="mt-1.5 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
            {{ t('legal.complianceBody') }}
          </p>
          <a
            :href="`mailto:${BRAND.emails.contact}`"
            class="mt-3 inline-flex items-center gap-1.5 break-all text-xs font-medium text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
          >
            <Mail class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ BRAND.emails.contact }}</span>
          </a>
          <div class="mt-2">
            <NuxtLink
              :to="{ path: localePath('/diagnostico'), query: { servicio: 'revision-legal' } }"
              class="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('legal.legalContact') }}</span>
              <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
      </aside>

      <!-- Center Column: Legal Document Header & Numbered Clauses -->
      <div class="legal-print-main space-y-6 lg:col-span-6">
        <header
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <UiBaseBadge variant="accent">
            {{ t('legal.eyebrow') }}
          </UiBaseBadge>

          <h1
            class="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]"
          >
            {{ t(`${document.i18nKey}.title`) }}
          </h1>
          <p class="mt-3 text-sm leading-6 text-[#475569] sm:text-base sm:leading-7 dark:text-[#94A3B8]">
            {{ t(`${document.i18nKey}.subtitle`) }}
          </p>

          <div
            class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]"
          >
            <div class="flex flex-wrap items-center gap-4 text-xs text-[#475569] dark:text-[#94A3B8]">
              <span>
                {{ t('legal.lastUpdatedLabel') }}:
                <strong class="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ t(`${document.i18nKey}.lastUpdated`) }}
                </strong>
              </span>
              <span class="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-0.5 font-semibold text-[#0F172A] tabular-nums dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC]">
                {{ t('legal.versionLabel') }} {{ document.version }}
              </span>
            </div>

            <button
              type="button"
              class="no-print inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 text-xs font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
              @click="handlePrint"
            >
              <Printer class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ t('legal.downloadPdf') }}</span>
            </button>
          </div>
        </header>

        <!-- Explicit Corporate Draft Notice -->
        <div
          class="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs leading-5 font-medium text-[#92400E] dark:border-[#92400E]/60 dark:bg-[#451A03]/40 dark:text-[#FDE68A]"
        >
          {{ t('legal.draftNotice') }}
        </div>

        <!-- Numbered Clauses Card -->
        <article
          class="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:divide-[#1E293B] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <section
            v-for="sectionId in document.sectionIds"
            :id="sectionId"
            :key="`${document.slug}-${sectionId}`"
            class="scroll-mt-24 py-6 first:pt-0 last:pb-0"
          >
            <h2 class="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t(`${document.i18nKey}.sections.${sectionId}.title`) }}
            </h2>
            <div class="mt-3 space-y-3 text-sm leading-7 text-[#475569] dark:text-[#CBD5E1]">
              <p
                v-for="(paragraph, pIdx) in getParagraphs(sectionId)"
                :key="`${sectionId}-p-${pIdx}`"
              >
                {{ paragraph }}
              </p>
            </div>
          </section>
        </article>
      </div>

      <!-- Right Sticky Column: TOC Scrollspy + NDA Card -->
      <aside class="no-print space-y-5 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
        <div
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <p class="px-2.5 text-[11px] font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
            {{ t('legal.tocTitle') }}
          </p>
          <nav class="mt-3 flex flex-col gap-0.5" :aria-label="t('legal.tocTitle')">
            <a
              v-for="sectionId in document.sectionIds"
              :key="`toc-${sectionId}`"
              :href="`#${sectionId}`"
              class="rounded-r-md border-l-2 px-3 py-1.5 text-xs leading-5 transition-colors"
              :class="
                activeClauseId === sectionId
                  ? 'border-[#1D4ED8] bg-[#EFF6FF]/60 font-semibold text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[rgba(30,58,138,0.28)] dark:text-[#93C5FD]'
                  : 'border-transparent font-medium text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              "
              :aria-current="activeClauseId === sectionId ? 'location' : undefined"
              @click="activeClauseId = sectionId"
            >
              {{ t(`${document.i18nKey}.sections.${sectionId}.title`) }}
            </a>
          </nav>
        </div>

        <div
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <FileText class="h-4 w-4" :stroke-width="1.5" />
          </span>
          <h2 class="mt-3 text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t('legal.ndaTitle') }}
          </h2>
          <p class="mt-1.5 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
            {{ t('legal.ndaBody') }}
          </p>
          <NuxtLink
            :to="{ path: localePath('/diagnostico'), query: { servicio: 'revision-legal' } }"
            class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
          >
            <span>{{ t('legal.ndaCta') }}</span>
            <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>
        </div>
      </aside>
    </div>
  </div>
</template>
