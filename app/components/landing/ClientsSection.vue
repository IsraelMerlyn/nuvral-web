<script setup lang="ts">
import { Building2, Globe, HeartHandshake, Landmark, Radio, Stethoscope } from 'lucide-vue-next'
import type { Component } from 'vue'
import { CLIENTS, type ClientSectorIcon } from '~/data/clients'

/**
 * Symmetric 3x2 production clients and alliances grid (6 clients).
 * Official logos are served locally as optimized WebP assets inside uniform
 * editorial capsules (explicit width/height for CLS = 0).
 */
const { t } = useI18n()

const iconMap: Record<ClientSectorIcon, Component> = {
  landmark: Landmark,
  'heart-handshake': HeartHandshake,
  'building-2': Building2,
  radio: Radio,
  stethoscope: Stethoscope,
  globe: Globe,
}
</script>

<template>
  <section
    id="clientes"
    class="scroll-mt-20 border-y border-[#E2E8F0] bg-[#FFFFFF] py-14 sm:py-16 dark:border-[#1E293B] dark:bg-[#111827]/50"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-xs font-semibold tracking-widest text-[#1549C7] uppercase dark:text-[#93C5FD]">
          {{ t('landing.clients.eyebrow') }}
        </p>
        <h2
          class="mt-2 text-2xl font-bold tracking-tight text-[#0E1E36] sm:text-3xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.clients.title') }}
        </h2>
      </div>

      <!-- Uniform 3x2 grid on desktop (2x3 tablet, 1-column mobile) -->
      <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="client in CLIENTS"
          :key="client.id"
          class="flex h-full items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-[0_1px_2px_rgba(14,30,54,0.04)] transition-colors hover:border-[#CBD5E1] sm:p-6 dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <div
            class="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border p-2"
            :class="
              client.logoSrc
                ? client.logoSurface === 'dark'
                  ? 'border-[#1E293B] bg-[#000000] dark:border-[#334155]'
                  : 'border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#334155]'
                : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#1B5CF0] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]'
            "
          >
            <img
              v-if="client.logoSrc"
              :src="client.logoSrc"
              :alt="t(`${client.i18nKey}.logoAlt`)"
              :width="client.logoWidth"
              :height="client.logoHeight"
              loading="lazy"
              decoding="async"
              class="max-h-full max-w-full object-contain"
            >
            <component
              :is="iconMap[client.fallbackIcon]"
              v-else
              class="h-6 w-6"
              :stroke-width="1.5"
              aria-hidden="true"
            />
          </div>

          <div class="min-w-0 flex-1">
            <h3 class="text-base font-bold leading-6 tracking-tight text-[#0E1E36] dark:text-[#F8FAFC]">
              {{ t(`${client.i18nKey}.name`) }}
            </h3>
            <div class="mt-2">
              <UiBaseBadge variant="accent">
                {{ t(`${client.i18nKey}.platform`) }}
              </UiBaseBadge>
            </div>
            <p class="mt-2.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${client.i18nKey}.description`) }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
