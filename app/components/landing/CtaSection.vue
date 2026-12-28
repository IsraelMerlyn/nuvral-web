<script setup lang="ts">
import { ArrowRight, MessageCircle } from 'lucide-vue-next'
import { buildWhatsAppUrl } from '~/config/brand'

/**
 * Closing dark conversion banner linking directly to the diagnostic scheduler
 * and WhatsApp Business with a localized prefilled message.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const { trackBusinessEvent } = useAnalyticsEvents()

const whatsappHref = computed(() => buildWhatsAppUrl(t('common.whatsappDefaultMessage')))
</script>

<template>
  <section class="pb-16 sm:pb-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-2xl bg-[#0E1E36] px-6 py-12 text-center shadow-[0_1px_2px_rgba(14,30,54,0.08)] sm:px-12 sm:py-16 dark:border dark:border-[#1E3A8A]/60 dark:bg-[#111827]"
      >
        <!-- Subtle radial blue accent -->
        <div
          class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(27,92,240,0.24),transparent_60%)]"
          aria-hidden="true"
        />

        <div class="relative mx-auto max-w-2xl">
          <h2 class="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {{ t('landing.cta.title') }}
          </h2>
          <p class="mt-4 text-base leading-7 text-[#CBD5E1] sm:text-lg">
            {{ t('landing.cta.subtitle') }}
          </p>

          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <NuxtLink
              :to="localePath('/diagnostico')"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1B5CF0] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1549C7] sm:w-auto dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            >
              <span>{{ t('landing.cta.primaryCta') }}</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
            </NuxtLink>

            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B]/60 px-5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#475569] hover:bg-[#1E293B] sm:w-auto"
              @click="trackBusinessEvent('whatsapp_click', { source: 'landing_cta' })"
            >
              <MessageCircle class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ t('landing.cta.secondaryCta') }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
