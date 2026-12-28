<script setup lang="ts">
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-vue-next'
import { BRAND, buildWhatsAppUrl } from '~/config/brand'
import { PRODUCTS } from '~/data/products'

/**
 * Unified 4-column editorial footer rendered on every route.
 * Includes direct solution deep links, company routes, legal center links,
 * and an interactive Cookie Preferences trigger.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const { openPreferencesModal } = useCookieConsent()
const { trackBusinessEvent } = useAnalyticsEvents()

const homePath = computed(() => localePath('/'))
const solutionsPath = computed(() => localePath('/soluciones'))
const caseStudiesPath = computed(() => localePath('/casos-de-exito'))
const diagnosticPath = computed(() => localePath('/diagnostico'))

const copyrightLine = computed(() =>
  t('footer.copyright', { year: BRAND.copyrightYear, brand: BRAND.name }),
)
const whatsappHref = computed(() => buildWhatsAppUrl(t('common.whatsappDefaultMessage')))
</script>

<template>
  <footer
    class="no-print border-t border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0B1120]"
  >
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div class="space-y-4 lg:col-span-4">
          <NuxtLink :to="homePath" class="inline-flex rounded-md">
            <LayoutBrandLogo />
          </NuxtLink>
          <p class="max-w-xs text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
            {{ t('footer.description') }}
          </p>
          <ul class="space-y-1.5 text-xs">
            <li>
              <a
                :href="`mailto:${BRAND.emails.contact}`"
                class="inline-flex items-center gap-1.5 text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
                :aria-label="`${t('footer.contactChannels.sales')}: ${BRAND.emails.contact}`"
                @click="trackBusinessEvent('email_contact_click', { source: 'footer' })"
              >
                <Mail class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ BRAND.emails.contact }}</span>
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${BRAND.emails.support}`"
                class="inline-flex items-center gap-1.5 text-[#475569] transition-colors hover:text-[#1549C7] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
                :aria-label="`${t('footer.contactChannels.support')}: ${BRAND.emails.support}`"
              >
                <Mail class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ BRAND.emails.support }}</span>
              </a>
            </li>
            <li>
              <a
                :href="whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-[#475569] tabular-nums transition-colors hover:text-[#1549C7] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
                :aria-label="`${t('footer.contactChannels.whatsapp')}: ${BRAND.phoneInternational}`"
                @click="trackBusinessEvent('whatsapp_click', { source: 'footer' })"
              >
                <MessageCircle class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ BRAND.phoneInternational }}</span>
              </a>
            </li>
          </ul>
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <UiLocaleSwitcher />
            <a
              :href="BRAND.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:text-[#F8FAFC]"
              :aria-label="t('footer.linkedinLabel')"
            >
              <span>LinkedIn</span>
              <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="lg:col-span-3">
          <h2 class="text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
            {{ t('footer.solutionsTitle') }}
          </h2>
          <ul class="mt-4 space-y-2.5">
            <li v-for="product in PRODUCTS" :key="product.slug">
              <NuxtLink
                :to="{ path: solutionsPath, query: { producto: product.slug } }"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ product.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-2">
          <h2 class="text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
            {{ t('footer.companyTitle') }}
          </h2>
          <ul class="mt-4 space-y-2.5">
            <li>
              <NuxtLink
                :to="localePath('/nosotros')"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.about') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="`${homePath}#clientes`"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.clients') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="caseStudiesPath"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.caseStudies') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="`${homePath}#tecnologias`"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.technologies') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="`${homePath}#implementaciones`"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.deployments') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="diagnosticPath"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.companyLinks.diagnostic') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-3">
          <h2 class="text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
            {{ t('footer.legalTitle') }}
          </h2>
          <ul class="mt-4 space-y-2.5">
            <li>
              <NuxtLink
                :to="localePath('/legal/privacidad')"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.legalLinks.privacy') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/legal/terminos')"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.legalLinks.terms') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/legal/licencia')"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('footer.legalLinks.license') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/legal/cookies')"
                class="text-sm text-[#475569] transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#93C5FD]"
              >
                {{ t('legal.docs.cookies.navLabel') }}
              </NuxtLink>
            </li>
            <li>
              <button
                type="button"
                class="cursor-pointer text-left text-sm font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF] dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]"
                @click="openPreferencesModal"
              >
                {{ t('footer.legalLinks.cookiePreferences') }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center dark:border-[#1E293B] dark:text-[#94A3B8]"
      >
        <p>{{ copyrightLine }}</p>
        <p>{{ t('footer.madeIn') }}</p>
      </div>
    </div>
  </footer>
</template>
