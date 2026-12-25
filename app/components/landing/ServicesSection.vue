<script setup lang="ts">
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  GitMerge,
  Globe,
  LayoutTemplate,
  MessageCircle,
  Server,
  Smartphone,
  Users,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import {
  MANAGED_PROVIDERS,
  SERVICES,
  type EcosystemIconKey,
  type ServiceIconKey,
} from '~/data/services'

/**
 * Specialized engineering services grid:
 * 6 cards in a balanced 3x2 grid above a full-width horizontal featured card
 * for Custom Mobile App Development, followed by a discreet managed-ecosystem bar.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const diagnosticPath = computed(() => localePath('/diagnostico'))

const iconMap: Record<ServiceIconKey, Component> = {
  bot: Bot,
  server: Server,
  users: Users,
  'code-2': Code2,
  'layout-template': LayoutTemplate,
  'git-merge': GitMerge,
  smartphone: Smartphone,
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
          class="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.services.title') }}
        </h2>
        <p class="mt-3 text-base leading-7 text-[#475569] dark:text-[#94A3B8]">
          {{ t('landing.services.subtitle') }}
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="service in SERVICES"
          :key="service.slug"
          class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          :class="
            service.featuredWide
              ? 'flex flex-col gap-6 md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between lg:p-7'
              : 'flex h-full flex-col'
          "
        >
          <div :class="service.featuredWide ? 'flex flex-col gap-4 sm:flex-row sm:items-start lg:max-w-4xl' : 'flex flex-1 flex-col'">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <component :is="iconMap[service.icon]" class="h-5 w-5" :stroke-width="1.5" />
            </span>

            <div :class="service.featuredWide ? 'min-w-0 flex-1' : 'flex flex-1 flex-col'">
              <h3
                class="font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
                :class="service.featuredWide ? 'text-lg' : 'mt-4 text-base'"
              >
                {{ t(`${service.i18nKey}.title`) }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
                {{ t(`${service.i18nKey}.description`) }}
              </p>

              <ul v-if="service.tags?.length" class="mt-4 flex flex-wrap gap-2">
                <li
                  v-for="(tag, idx) in service.tags"
                  :key="`${service.slug}-tag-${idx}`"
                  class="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0F172A] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#E2E8F0]"
                >
                  {{ tag.i18nKey ? t(tag.i18nKey) : tag.label }}
                </li>
              </ul>
            </div>
          </div>

          <div :class="service.featuredWide ? 'shrink-0' : 'mt-auto pt-5'">
            <NuxtLink
              :to="{ path: diagnosticPath, query: { servicio: service.slug } }"
              class="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
              :class="
                service.featuredWide
                  ? 'h-10 justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-4 text-[#1E3A8A] hover:border-[#93C5FD] hover:bg-[#DBEAFE] dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD] dark:hover:bg-[rgba(30,58,138,0.5)]'
                  : 'text-[#1D4ED8] hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]'
              "
            >
              <span>{{ t('common.quoteService') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </article>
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
              class="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <component :is="ecosystemIconMap[provider.icon]" class="h-3.5 w-3.5" :stroke-width="1.5" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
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
