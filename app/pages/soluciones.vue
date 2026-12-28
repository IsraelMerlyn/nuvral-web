<script setup lang="ts">
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ShieldCheck,
} from 'lucide-vue-next'
import { BRAND } from '~/config/brand'
import {
  PRODUCTS,
  getProductBySlug,
  type ProductDefinition,
  type ProductSlug,
  type ProductStatus,
} from '~/data/products'

/**
 * Interactive Solutions & Technical Spec Sheets view (/soluciones).
 * Synchronizes the selected platform with the ?producto= query parameter
 * without full page reload, supports keyboard tab navigation, and provides
 * a responsive comparison table whose rows jump smoothly back to the spec sheet.
 */
const { t } = useI18n()
const siteUrl = useSiteUrl()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()

const specPanelRef = ref<HTMLElement | null>(null)
const tabButtonRefs = ref<Array<HTMLButtonElement | null>>([])

function resolveSlugFromQuery(value: unknown): ProductSlug {
  const raw = Array.isArray(value) ? value[0] : value
  const found = typeof raw === 'string' ? getProductBySlug(raw) : undefined
  return found ? found.slug : PRODUCTS[0]!.slug
}

const activeSlug = ref<ProductSlug>(resolveSlugFromQuery(route.query.producto))

watch(
  () => route.query.producto,
  (nextQuery) => {
    const resolved = resolveSlugFromQuery(nextQuery)
    if (resolved !== activeSlug.value) {
      activeSlug.value = resolved
    }
  },
)

const activeProduct = computed<ProductDefinition>(
  () => getProductBySlug(activeSlug.value) ?? PRODUCTS[0]!,
)

function statusVariant(status: ProductStatus): 'status' | 'neutral' | 'accent' {
  if (status === 'production') return 'status'
  if (status === 'closed-beta') return 'accent'
  return 'neutral'
}

const specRows = computed(() => [
  { key: 'architecture', label: t('products.solutionsPage.specLabels.architecture') },
  { key: 'stack', label: t('products.solutionsPage.specLabels.stack') },
  { key: 'database', label: t('products.solutionsPage.specLabels.database') },
  { key: 'deployment', label: t('products.solutionsPage.specLabels.deployment') },
  { key: 'privacyAi', label: t('products.solutionsPage.specLabels.privacyAi') },
  { key: 'adoption', label: t('products.solutionsPage.specLabels.adoption'), tabular: true },
])

function scrollSpecIntoView(): void {
  if (!import.meta.client || !specPanelRef.value) return
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  specPanelRef.value.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  })
}

async function selectProduct(
  slug: ProductSlug,
  options: { scrollToPanel?: boolean; focusTab?: boolean } = {},
): Promise<void> {
  activeSlug.value = slug

  await router.replace({
    query: { ...route.query, producto: slug },
  })

  await nextTick()

  const idx = PRODUCTS.findIndex((p) => p.slug === slug)
  const btn = idx >= 0 ? tabButtonRefs.value[idx] : null
  if (btn) {
    btn.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    if (options.focusTab) {
      btn.focus()
    }
  }

  if (options.scrollToPanel) {
    scrollSpecIntoView()
  }
}

function onTabKeydown(event: KeyboardEvent, index: number): void {
  const last = PRODUCTS.length - 1
  let nextIndex = -1

  if (event.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = last

  if (nextIndex >= 0) {
    event.preventDefault()
    const target = PRODUCTS[nextIndex]
    if (target) {
      void selectProduct(target.slug, { focusTab: true })
    }
  }
}

useSeoMeta({
  title: () => t('seo.solutionsTitle'),
  description: () => t('seo.solutionsDescription'),
  ogTitle: () => `${t('seo.solutionsTitle')} | ${BRAND.legalBrandName}`,
  ogDescription: () => t('seo.solutionsDescription'),
  twitterTitle: () => `${t('seo.solutionsTitle')} | ${BRAND.legalBrandName}`,
  twitterDescription: () => t('seo.solutionsDescription'),
})

useSoftwareApplicationSchema(() => ({
  key: activeProduct.value.slug,
  name: `${activeProduct.value.name} by Nuvral Software`,
  description: t(`${activeProduct.value.i18nKey}.shortDescription`),
  applicationCategory: 'BusinessApplication',
  operatingSystem: activeProduct.value.platformBadge ?? 'Web, Linux',
  softwareVersion: activeProduct.value.version,
  url: `${siteUrl.value}${localePath('/soluciones')}?producto=${activeProduct.value.slug}`,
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
          {{ t('seo.solutionsTitle') }}
        </li>
      </ol>
    </nav>

    <!-- Header -->
    <header class="mt-6 max-w-3xl">
      <h1
        class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.625rem] lg:leading-tight dark:text-[#F8FAFC]"
      >
        {{ t('products.solutionsPage.title') }}
      </h1>
      <p class="mt-4 text-base leading-7 text-[#475569] sm:text-lg dark:text-[#94A3B8]">
        {{ t('products.solutionsPage.subtitle') }}
      </p>
    </header>

    <!-- Single-row scrollable platform tablist -->
    <div
      class="mt-8 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div
        role="tablist"
        :aria-label="t('products.solutionsPage.tabsLabel')"
        class="flex gap-2 overflow-x-auto pb-0 [scrollbar-width:thin]"
      >
        <button
          v-for="(product, idx) in PRODUCTS"
          :id="`tab-${product.slug}`"
          :key="product.slug"
          :ref="(el) => { tabButtonRefs[idx] = el as HTMLButtonElement | null }"
          type="button"
          role="tab"
          :aria-selected="activeSlug === product.slug"
          :tabindex="activeSlug === product.slug ? 0 : -1"
          class="relative flex-none cursor-pointer whitespace-nowrap rounded-t-lg px-4 py-2.5 text-sm font-semibold transition-colors"
          :class="
            activeSlug === product.slug
              ? 'bg-[#EFF6FF] text-[#1E3A8A] after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-[#1D4ED8] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD] dark:after:border-[#60A5FA]'
              : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#161F33] dark:hover:text-[#F8FAFC]'
          "
          @click="selectProduct(product.slug)"
          @keydown="onTabKeydown($event, idx)"
        >
          {{ product.name }}
        </button>
      </div>
    </div>

    <!-- Active Platform Specification (2 Columns) -->
    <section
      ref="specPanelRef"
      role="tabpanel"
      :aria-labelledby="`tab-${activeProduct.slug}`"
      class="mt-8 scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <!-- Left: Overview, 2x2 Capabilities, CTAs -->
      <div
        class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-7 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <div class="flex flex-wrap items-center gap-2">
          <UiBaseBadge variant="accent">
            {{ t(`${activeProduct.i18nKey}.sector`) }}
          </UiBaseBadge>
          <UiBaseBadge :variant="statusVariant(activeProduct.status)" :dot="activeProduct.status === 'production'">
            {{ t(`products.status.${activeProduct.status}`) }}
          </UiBaseBadge>
          <UiBaseBadge v-if="activeProduct.platformBadge" variant="neutral">
            {{ activeProduct.platformBadge }}
          </UiBaseBadge>
        </div>

        <div class="mt-4">
          <h2 class="text-2xl font-bold tracking-tight text-[#0E1E36] sm:text-3xl dark:text-[#F8FAFC]">
            {{ activeProduct.name }}
          </h2>
          <p class="mt-0.5 text-xs font-semibold tracking-wide text-[#475569] dark:text-[#94A3B8]">
            {{ t('landing.products.byNuvral') }}
          </p>
        </div>

        <p class="mt-3 text-base font-semibold leading-6 text-[#1549C7] dark:text-[#93C5FD]">
          {{ t(`${activeProduct.i18nKey}.tagline`) }}
        </p>

        <p class="mt-2 text-base leading-7 text-[#475569] dark:text-[#94A3B8]">
          {{ t(`${activeProduct.i18nKey}.shortDescription`) }}
        </p>

        <p class="mt-3 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
          <span class="font-semibold text-[#0E1E36] dark:text-[#F8FAFC]">
            {{ t('products.solutionsPage.targetAudienceLabel') }}:
          </span>
          {{ t(`${activeProduct.i18nKey}.targetAudience`) }}
        </p>

        <div v-if="activeProduct.hasBetaPill" class="mt-4">
          <UiBaseBadge variant="status">
            {{ t('landing.products.betaPill') }}
          </UiBaseBadge>
        </div>

        <div class="mt-8">
          <h3 class="text-xs font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
            {{ t('products.solutionsPage.capabilitiesTitle') }}
          </h3>

          <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              v-for="capKey in activeProduct.capabilityKeys"
              :key="`${activeProduct.slug}-${capKey}`"
              class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]"
            >
              <div class="flex items-start gap-2.5">
                <CheckCircle2
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <div>
                  <h4 class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {{ t(`${activeProduct.i18nKey}.capabilities.${capKey}.title`) }}
                  </h4>
                  <p class="mt-1 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
                    {{ t(`${activeProduct.i18nKey}.capabilities.${capKey}.description`) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <NuxtLink
            :to="{ path: localePath('/diagnostico'), query: { producto: activeProduct.slug } }"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
          >
            <span>{{ t('products.solutionsPage.requestProductDemo') }}</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>

          <NuxtLink
            v-if="activeProduct.caseStudyId"
            :to="`${localePath('/casos-de-exito')}#${activeProduct.caseStudyId}`"
            class="inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
          >
            {{ t('products.solutionsPage.viewCaseStudy') }}
          </NuxtLink>
        </div>
      </div>

      <!-- Right: Engineering Spec Sheet + Data Sovereignty -->
      <aside class="space-y-5 lg:col-span-5">
        <div
          class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
        >
          <div class="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
            <h2 class="text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t('products.solutionsPage.specSheetTitle') }}
            </h2>
            <UiBaseBadge variant="neutral" class="tabular-nums">
              {{ t('products.solutionsPage.versionLabel') }} {{ activeProduct.version }}
            </UiBaseBadge>
          </div>

          <dl class="mt-4 divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            <div
              v-for="row in specRows"
              :key="row.key"
              class="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <dt class="text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ row.label }}
              </dt>
              <dd
                class="text-sm font-medium text-[#0F172A] sm:text-right dark:text-[#F8FAFC]"
                :class="{ 'tabular-nums': row.tabular }"
              >
                {{ t(`${activeProduct.i18nKey}.specs.${row.key}`) }}
              </dd>
            </div>
          </dl>
        </div>

        <div
          class="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-5 dark:border-[#065F46]/60 dark:bg-[rgba(6,95,70,0.18)]"
        >
          <div class="flex items-start gap-3">
            <span
              class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#065F46] ring-1 ring-[#A7F3D0] dark:bg-[#0B1120] dark:text-[#6EE7B7] dark:ring-[#065F46]/60"
              aria-hidden="true"
            >
              <ShieldCheck class="h-4 w-4" :stroke-width="1.5" />
            </span>
            <div>
              <h3 class="text-sm font-bold text-[#065F46] dark:text-[#6EE7B7]">
                {{ t('products.solutionsPage.sovereigntyTitle') }}
              </h3>
              <p class="mt-1 text-xs leading-5 text-[#065F46]/90 dark:text-[#A7F3D0]">
                {{ t('products.solutionsPage.sovereigntyBody') }}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </section>

    <!-- Bottom Responsive Comparison Table -->
    <section class="mt-16">
      <div class="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="comparison-table-title"
          class="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
        >
          {{ t('products.solutionsPage.comparisonTitle') }}
        </h2>
        <p class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
          {{ t('products.solutionsPage.comparisonHint') }}
        </p>
      </div>

      <div
        tabindex="0"
        role="region"
        aria-labelledby="comparison-table-title"
        class="mt-5 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <table class="min-w-[780px] w-full border-collapse text-left text-sm">
          <caption class="sr-only">
            {{ t('products.solutionsPage.tableCaption') }}
          </caption>
          <thead class="border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1E293B] dark:bg-[#161F33]">
            <tr>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.platform') }}
              </th>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.sector') }}
              </th>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.deployment') }}
              </th>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.database') }}
              </th>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.status') }}
              </th>
              <th scope="col" class="px-4 py-3 text-xs font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                {{ t('products.solutionsPage.tableHeaders.adoption') }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            <tr
              v-for="product in PRODUCTS"
              :key="`row-${product.slug}`"
              class="cursor-pointer transition-colors"
              :class="
                activeSlug === product.slug
                  ? 'bg-[#EFF6FF]/70 dark:bg-[rgba(30,58,138,0.22)]'
                  : 'hover:bg-[#F8FAFC] dark:hover:bg-[#161F33]/60'
              "
              @click="selectProduct(product.slug, { scrollToPanel: true })"
            >
              <th scope="row" class="whitespace-nowrap px-4 py-3.5 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <button
                  type="button"
                  class="cursor-pointer text-left font-semibold text-[#1D4ED8] hover:underline dark:text-[#93C5FD]"
                  :aria-label="t('products.solutionsPage.selectRowAction', { name: product.name })"
                  @click.stop="selectProduct(product.slug, { scrollToPanel: true })"
                >
                  {{ product.name }}
                </button>
              </th>
              <td class="whitespace-nowrap px-4 py-3.5 text-[#475569] dark:text-[#94A3B8]">
                {{ t(`${product.i18nKey}.sector`) }}
              </td>
              <td class="px-4 py-3.5 text-[#0F172A] dark:text-[#E2E8F0]">
                {{ t(`${product.i18nKey}.specs.deployment`) }}
              </td>
              <td class="px-4 py-3.5 text-[#475569] dark:text-[#94A3B8]">
                {{ t(`${product.i18nKey}.specs.database`) }}
              </td>
              <td class="whitespace-nowrap px-4 py-3.5">
                <UiBaseBadge :variant="statusVariant(product.status)" :dot="product.status === 'production'">
                  {{ t(`products.status.${product.status}`) }}
                </UiBaseBadge>
              </td>
              <td class="whitespace-nowrap px-4 py-3.5 font-medium text-[#0F172A] tabular-nums dark:text-[#F8FAFC]">
                {{ t(`${product.i18nKey}.specs.adoption`) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
