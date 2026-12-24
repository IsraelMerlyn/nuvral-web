<script setup lang="ts">
import { Cpu, Database, Globe, Smartphone } from 'lucide-vue-next'
import type { Component } from 'vue'
import { TECH_PILLARS, type TechIconKey } from '~/data/technologies'

/**
 * Four-pillar engineering stack showcase.
 */
const { t } = useI18n()

const iconMap: Record<TechIconKey, Component> = {
  cpu: Cpu,
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
}
</script>

<template>
  <section
    id="tecnologias"
    class="scroll-mt-20 border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#1E293B] dark:bg-[#111827]/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <h2
          class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.technologies.title') }}
        </h2>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="pillar in TECH_PILLARS"
          :key="pillar.id"
          class="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <component :is="iconMap[pillar.icon]" class="h-5 w-5" :stroke-width="1.5" />
          </span>

          <h3 class="mt-4 text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t(`${pillar.i18nKey}.title`) }}
          </h3>
          <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t(`${pillar.i18nKey}.description`) }}
          </p>

          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="(item, index) in pillar.items"
              :key="`${pillar.id}-${index}`"
              class="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0F172A] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#E2E8F0]"
            >
              {{ item.i18nKey ? t(item.i18nKey) : item.label }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
