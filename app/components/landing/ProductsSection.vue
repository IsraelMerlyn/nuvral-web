<script setup lang="ts">
import { ArrowRight, Check } from 'lucide-vue-next'
import { OFFLINE_APP_PRODUCTS, WEB_AI_PRODUCTS } from '~/data/products'

/**
 * Official 7-product "Suite by Nuvral Software" ecosystem grid:
 * 1) Web, Cloud & Private AI Platforms (3 columns top row + 2 columns bottom row)
 * 2) Offline-First Desktop & Mobile Apps (2 columns)
 */
const { t } = useI18n()
const localePath = useLocalePath()

const solutionsPath = computed(() => localePath('/soluciones'))
const webAiTopRow = computed(() => WEB_AI_PRODUCTS.slice(0, 3))
const webAiBottomRow = computed(() => WEB_AI_PRODUCTS.slice(3))
</script>

<template>
  <section id="productos" class="scroll-mt-20 py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-widest text-[#1549C7] uppercase dark:text-[#93C5FD]">
          {{ t('landing.products.suiteEyebrow') }}
        </p>
        <h2
          class="mt-2 text-3xl font-bold tracking-tight text-[#0E1E36] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.products.title') }}
        </h2>
      </div>

      <!-- Group 1: Web, Cloud & Private AI Platforms (3 + 2) -->
      <div class="mt-12">
        <p class="text-xs font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
          {{ t('landing.products.webAiLabel') }}
        </p>

        <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="product in webAiTopRow"
            :key="product.slug"
            class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <UiBaseBadge variant="accent">
                {{ t(`${product.i18nKey}.sector`) }}
              </UiBaseBadge>
              <UiBaseBadge v-if="product.status === 'production'" variant="status" dot>
                {{ t('products.status.production') }}
              </UiBaseBadge>
              <span v-else class="text-xs font-medium text-[#475569] tabular-nums dark:text-[#94A3B8]">
                {{ product.version }}
              </span>
            </div>

            <div class="mt-4">
              <h3 class="text-lg font-bold tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
                {{ product.name }}
              </h3>
              <p class="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                {{ t('landing.products.byNuvral') }}
              </p>
            </div>

            <p class="mt-3 text-sm font-semibold leading-5 text-[#0E1E36] dark:text-[#E2E8F0]">
              {{ t(`${product.i18nKey}.tagline`) }}
            </p>
            <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${product.i18nKey}.shortDescription`) }}
            </p>

            <ul class="mt-5 space-y-2.5 text-sm text-[#0E1E36] dark:text-[#E2E8F0]">
              <li
                v-for="checkKey in product.checkKeys"
                :key="`${product.slug}-${checkKey}`"
                class="flex items-start gap-2.5"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#1B5CF0] dark:text-[#60A5FA]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <span class="leading-5">{{ t(`${product.i18nKey}.${checkKey}`) }}</span>
              </li>
            </ul>

            <div class="mt-auto pt-6">
              <div class="border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                <NuxtLink
                  :to="{ path: solutionsPath, query: { producto: product.slug } }"
                  class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
                >
                  <span>{{ t('common.viewSpecSheet') }}</span>
                  <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>

        <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article
            v-for="product in webAiBottomRow"
            :key="product.slug"
            class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <UiBaseBadge variant="accent">
                {{ t(`${product.i18nKey}.sector`) }}
              </UiBaseBadge>
              <span class="text-xs font-medium text-[#475569] tabular-nums dark:text-[#94A3B8]">
                {{ product.version }}
              </span>
            </div>

            <div class="mt-4">
              <h3 class="text-lg font-bold tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
                {{ product.name }}
              </h3>
              <p class="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                {{ t('landing.products.byNuvral') }}
              </p>
            </div>

            <p class="mt-3 text-sm font-semibold leading-5 text-[#0E1E36] dark:text-[#E2E8F0]">
              {{ t(`${product.i18nKey}.tagline`) }}
            </p>
            <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${product.i18nKey}.shortDescription`) }}
            </p>

            <ul class="mt-5 space-y-2.5 text-sm text-[#0E1E36] dark:text-[#E2E8F0]">
              <li
                v-for="checkKey in product.checkKeys"
                :key="`${product.slug}-${checkKey}`"
                class="flex items-start gap-2.5"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#1B5CF0] dark:text-[#60A5FA]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <span class="leading-5">{{ t(`${product.i18nKey}.${checkKey}`) }}</span>
              </li>
            </ul>

            <div class="mt-auto pt-6">
              <div class="border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                <NuxtLink
                  :to="{ path: solutionsPath, query: { producto: product.slug } }"
                  class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
                >
                  <span>{{ t('common.viewSpecSheet') }}</span>
                  <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>

      <!-- Group 2: Offline-First Desktop & Mobile Apps (2 columns) -->
      <div class="mt-14">
        <p class="text-xs font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
          {{ t('landing.products.offlineAppsLabel') }}
        </p>

        <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article
            v-for="product in OFFLINE_APP_PRODUCTS"
            :key="product.slug"
            class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <UiBaseBadge variant="accent">
                {{ t(`${product.i18nKey}.sector`) }}
              </UiBaseBadge>
              <UiBaseBadge v-if="product.platformBadge" variant="neutral">
                {{ product.platformBadge }}
              </UiBaseBadge>
            </div>

            <div class="mt-4">
              <div class="flex flex-wrap items-center gap-2.5">
                <h3 class="text-lg font-bold tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
                  {{ product.name }}
                </h3>
                <UiBaseBadge v-if="product.hasBetaPill" variant="status">
                  {{ t('landing.products.betaPill') }}
                </UiBaseBadge>
              </div>
              <p class="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                {{ t('landing.products.byNuvral') }}
              </p>
            </div>

            <p class="mt-3 text-sm font-semibold leading-5 text-[#0E1E36] dark:text-[#E2E8F0]">
              {{ t(`${product.i18nKey}.tagline`) }}
            </p>
            <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${product.i18nKey}.shortDescription`) }}
            </p>

            <ul class="mt-5 space-y-2.5 text-sm text-[#0E1E36] dark:text-[#E2E8F0]">
              <li
                v-for="checkKey in product.checkKeys"
                :key="`${product.slug}-${checkKey}`"
                class="flex items-start gap-2.5"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#1B5CF0] dark:text-[#60A5FA]"
                  :stroke-width="1.5"
                  aria-hidden="true"
                />
                <span class="leading-5">{{ t(`${product.i18nKey}.${checkKey}`) }}</span>
              </li>
            </ul>

            <div class="mt-auto pt-6">
              <div class="border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                <NuxtLink
                  :to="{ path: solutionsPath, query: { producto: product.slug } }"
                  class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
                >
                  <span>{{ t('common.viewSpecSheet') }}</span>
                  <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
