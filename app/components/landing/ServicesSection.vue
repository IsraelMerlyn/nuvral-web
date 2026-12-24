<script setup lang="ts">
import {
  ArrowRight,
  Bot,
  Code2,
  GitMerge,
  LayoutTemplate,
  Server,
  Users,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import { SERVICES, type ServiceIconKey } from '~/data/services'

/**
 * 3x2 grid of specialized software and private AI engineering services.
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
          class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <component :is="iconMap[service.icon]" class="h-5 w-5" :stroke-width="1.5" />
          </span>

          <h3 class="mt-4 text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t(`${service.i18nKey}.title`) }}
          </h3>
          <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${service.i18nKey}.description`) }}
          </p>

          <div class="mt-auto pt-5">
            <NuxtLink
              :to="{ path: diagnosticPath, query: { servicio: service.slug } }"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
            >
              <span>{{ t('common.quoteService') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
