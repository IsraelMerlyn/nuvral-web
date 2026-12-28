<script setup lang="ts">
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cloud,
  GitMerge,
  Globe,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import {
  MANAGED_PROVIDERS,
  PRIMARY_SERVICES,
  SPECIALIZED_SERVICES,
  type EcosystemIconKey,
  type ServiceIconKey,
} from '~/data/services'

/**
 * B2B Services Catalog:
 * - 5 active core services arranged in a balanced 3 + 2 editorial grid
 * - 4 compact specialized services & support retainers in a 4-column strip
 * - Discreet managed infrastructure & ecosystem footer bar (zero external images)
 */
const { t } = useI18n()
const localePath = useLocalePath()
const diagnosticPath = computed(() => localePath('/diagnostico'))

const primaryTopRow = computed(() => PRIMARY_SERVICES.slice(0, 3))
const primaryBottomRow = computed(() => PRIMARY_SERVICES.slice(3))

const iconMap: Record<ServiceIconKey, Component> = {
  bot: Bot,
  'layout-template': LayoutTemplate,
  mail: Mail,
  'map-pin': MapPin,
  smartphone: Smartphone,
  'shopping-bag': ShoppingBag,
  'git-merge': GitMerge,
  'bar-chart-3': BarChart3,
  'shield-check': ShieldCheck,
}

const ecosystemIconMap: Record<EcosystemIconKey, Component> = {
  globe: Globe,
  cloud: Cloud,
  'message-circle': MessageCircle,
  server: Server,
}
</script>

<template>
  <section
    id="servicios"
    class="scroll-mt-20 border-y border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#1E293B] dark:bg-[#111827]/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <UiBaseBadge variant="accent">
          {{ t('landing.services.badge') }}
        </UiBaseBadge>
        <h2
          class="mt-4 text-3xl font-bold tracking-tight text-[#0E1E36] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.services.title') }}
        </h2>
        <p class="mt-3 text-base leading-7 text-[#475569] dark:text-[#94A3B8]">
          {{ t('landing.services.subtitle') }}
        </p>
      </div>

      <!-- 5 Core B2B Services: balanced 3 + 2 grid -->
      <div class="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="service in primaryTopRow"
          :key="service.slug"
          class="flex h-full flex-col rounded-xl border bg-[#F8FAFC] p-6 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:bg-[#111827] dark:hover:border-[#334155]"
          :class="
            service.isHook
              ? 'border-[#C7DCFE] dark:border-[#1E3A8A]/80'
              : 'border-[#E2E8F0] dark:border-[#1E293B]'
          "
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1B5CF0] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <component :is="iconMap[service.icon]" class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <UiBaseBadge v-if="service.isHook" variant="accent">
              {{ t('landing.services.featuredLabel') }}
            </UiBaseBadge>
          </div>

          <h3 class="mt-4 text-base font-bold tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
            {{ t(`${service.i18nKey}.title`) }}
          </h3>
          <p class="mt-2 text-sm font-semibold leading-5 text-[#1549C7] dark:text-[#93C5FD]">
            {{ t(`${service.i18nKey}.hook`) }}
          </p>
          <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${service.i18nKey}.description`) }}
          </p>

          <ul v-if="service.tags?.length" class="mt-4 flex flex-wrap gap-1.5">
            <li
              v-for="(tag, idx) in service.tags"
              :key="`${service.slug}-tag-${idx}`"
              class="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0E1E36] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#E2E8F0]"
            >
              {{ tag.i18nKey ? t(tag.i18nKey) : tag.label }}
            </li>
          </ul>

          <div class="mt-auto pt-5">
            <NuxtLink
              :to="{ path: diagnosticPath, query: { servicio: service.slug } }"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('common.quoteService') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </article>
      </div>

      <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <article
          v-for="service in primaryBottomRow"
          :key="service.slug"
          class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <span
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1B5CF0] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <component :is="iconMap[service.icon]" class="h-5 w-5" :stroke-width="1.5" />
          </span>

          <h3 class="mt-4 text-base font-bold tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
            {{ t(`${service.i18nKey}.title`) }}
          </h3>
          <p class="mt-2 text-sm font-semibold leading-5 text-[#1549C7] dark:text-[#93C5FD]">
            {{ t(`${service.i18nKey}.hook`) }}
          </p>
          <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${service.i18nKey}.description`) }}
          </p>

          <ul v-if="service.tags?.length" class="mt-4 flex flex-wrap gap-1.5">
            <li
              v-for="(tag, idx) in service.tags"
              :key="`${service.slug}-tag-${idx}`"
              class="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0E1E36] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#E2E8F0]"
            >
              {{ tag.i18nKey ? t(tag.i18nKey) : tag.label }}
            </li>
          </ul>

          <div class="mt-auto pt-5">
            <NuxtLink
              :to="{ path: diagnosticPath, query: { servicio: service.slug } }"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('common.quoteService') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Compact Sub-block: 4 Specialized Services & Support Retainers -->
      <div class="mt-10">
        <p class="text-xs font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
          {{ t('landing.services.specializedTitle') }}
        </p>

        <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="service in SPECIALIZED_SERVICES"
            :key="service.slug"
            class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <div class="flex items-start gap-3">
              <span
                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1B5CF0] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
                aria-hidden="true"
              >
                <component :is="iconMap[service.icon]" class="h-4 w-4" :stroke-width="1.5" />
              </span>
              <h3 class="text-sm font-bold leading-5 text-[#0E1E36] dark:text-[#F8FAFC]">
                {{ t(`${service.i18nKey}.title`) }}
              </h3>
            </div>
            <p class="mt-2.5 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${service.i18nKey}.description`) }}
            </p>
            <div class="mt-auto pt-4">
              <NuxtLink
                :to="{ path: diagnosticPath, query: { servicio: service.slug } }"
                class="inline-flex items-center gap-1 text-xs font-semibold text-[#1549C7] transition-colors hover:text-[#1B5CF0] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
              >
                <span>{{ t('common.quoteService') }}</span>
                <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>

      <!-- Discreet managed infrastructure & ecosystem strip (zero external image requests) -->
      <div
        class="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 dark:border-[#1E293B] dark:bg-[#111827]/70"
      >
        <p class="text-[11px] font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
          {{ t('services.ecosystem.title') }}
        </p>
        <ul class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="provider in MANAGED_PROVIDERS"
            :key="provider.id"
            class="flex items-start gap-2.5"
          >
            <span
              class="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[#1B5CF0] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <component :is="ecosystemIconMap[provider.icon]" class="h-3.5 w-3.5" :stroke-width="1.5" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-[#0E1E36] dark:text-[#F8FAFC]">
                {{ provider.name }}
              </p>
              <p class="text-xs leading-4 text-[#475569] dark:text-[#94A3B8]">
                {{ t(provider.i18nKey) }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
