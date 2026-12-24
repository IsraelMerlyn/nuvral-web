<script setup lang="ts">
import { Landmark, Stethoscope } from 'lucide-vue-next'
import { CLIENTS, type ClientAlliance } from '~/data/clients'

/**
 * Production clients and alliances strip using NDA-compatible labels.
 * Renders an official logo when client.logoSrc is defined; otherwise displays
 * a restrained monochrome Lucide mark.
 */
const { t } = useI18n()

function getFallbackIcon(client: ClientAlliance) {
  return client.productSlug === 'predicops' ? Landmark : Stethoscope
}
</script>

<template>
  <section
    id="clientes"
    class="scroll-mt-20 border-y border-[#E2E8F0] bg-[#FFFFFF] py-14 sm:py-16 dark:border-[#1E293B] dark:bg-[#111827]/50"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('landing.clients.eyebrow') }}
        </p>
        <h2
          class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]"
        >
          {{ t('landing.clients.title') }}
        </h2>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <article
          v-for="client in CLIENTS"
          :key="client.id"
          class="flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <div
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#94A3B8]"
          >
            <img
              v-if="client.logoSrc"
              :src="client.logoSrc"
              :alt="t(`${client.i18nKey}.name`)"
              width="32"
              height="32"
              class="h-7 w-7 object-contain"
              loading="lazy"
            >
            <component
              :is="getFallbackIcon(client)"
              v-else
              class="h-5 w-5"
              :stroke-width="1.5"
              aria-hidden="true"
            />
          </div>

          <div class="min-w-0">
            <h3 class="text-sm font-semibold leading-5 text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t(`${client.i18nKey}.name`) }}
            </h3>
            <p class="mt-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${client.i18nKey}.platform`) }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
