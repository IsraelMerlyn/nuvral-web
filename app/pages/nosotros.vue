<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  Code2,
  Compass,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Target,
  User,
  Users,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import { BRAND, buildWhatsAppUrl } from '~/config/brand'
import {
  ABOUT_VALUES,
  METHODOLOGY_PHASES,
  REMOTE_INDICATORS,
  type AboutValueIconKey,
} from '~/data/about'

/**
 * Institutional /nosotros (/en/nosotros) page presenting Nuvral's mission,
 * vision, engineering values, user-centered Agile + QA methodology, founder
 * leadership profile, and Remote-First operating model anchored in Tlaxiaco, Oaxaca.
 */
const { locale, t } = useI18n()
const siteUrl = useSiteUrl()
const localePath = useLocalePath()
const { trackBusinessEvent } = useAnalyticsEvents()

const founderDisplayName = `${BRAND.founder.name} (${BRAND.founder.alternateName[0]})`
const whatsappHref = computed(() => buildWhatsAppUrl(t('common.whatsappDefaultMessage')))

const valueIconMap: Record<AboutValueIconKey, Component> = {
  'shield-check': ShieldCheck,
  'check-circle-2': CheckCircle2,
  users: Users,
  'message-square': MessageSquare,
}

useSeoMeta({
  title: () => t('seo.aboutTitle'),
  description: () => t('seo.aboutDescription'),
  ogTitle: () => `${t('seo.aboutTitle')} | ${BRAND.legalBrandName}`,
  ogDescription: () => t('seo.aboutDescription'),
  twitterTitle: () => `${t('seo.aboutTitle')} | ${BRAND.legalBrandName}`,
  twitterDescription: () => t('seo.aboutDescription'),
})

useAboutPageSchema(() => ({
  name: `${t('seo.aboutTitle')} | ${BRAND.legalBrandName}`,
  description: t('seo.aboutDescription'),
  url: locale.value === 'en' ? `${siteUrl.value}/en/nosotros` : `${siteUrl.value}/nosotros`,
  inLanguage: locale.value === 'en' ? 'en' : 'es-MX',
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
          {{ t('about.breadcrumb') }}
        </li>
      </ol>
    </nav>

    <!-- Header -->
    <header class="mt-6 max-w-3xl">
      <UiBaseBadge variant="accent" dot>
        {{ t('about.eyebrow') }}
      </UiBaseBadge>
      <h1
        class="mt-5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] dark:text-[#F8FAFC]"
      >
        {{ t('about.title') }}
      </h1>
      <p class="mt-4 text-base leading-7 text-[#475569] sm:text-lg sm:leading-8 dark:text-[#94A3B8]">
        {{ t('about.subtitle') }}
      </p>
    </header>

    <!-- Mission & Vision (2 columns) -->
    <section class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      <article
        class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <span
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
          aria-hidden="true"
        >
          <Target class="h-5 w-5" :stroke-width="1.5" />
        </span>
        <h2 class="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {{ t('about.mission.title') }}
        </h2>
        <p class="mt-3 text-sm leading-7 text-[#475569] sm:text-base dark:text-[#94A3B8]">
          {{ t('about.mission.body') }}
        </p>
      </article>

      <article
        class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <span
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
          aria-hidden="true"
        >
          <Compass class="h-5 w-5" :stroke-width="1.5" />
        </span>
        <h2 class="mt-4 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {{ t('about.vision.title') }}
        </h2>
        <p class="mt-3 text-sm leading-7 text-[#475569] sm:text-base dark:text-[#94A3B8]">
          {{ t('about.vision.body') }}
        </p>
      </article>
    </section>

    <!-- Engineering Values (2x2) -->
    <section class="mt-16">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('about.values.eyebrow') }}
        </p>
        <h2 class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
          {{ t('about.values.title') }}
        </h2>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <article
          v-for="val in ABOUT_VALUES"
          :key="val.id"
          class="flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
        >
          <span
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
            aria-hidden="true"
          >
            <component :is="valueIconMap[val.icon]" class="h-5 w-5" :stroke-width="1.5" />
          </span>
          <div>
            <h3 class="text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t(`${val.i18nKey}.title`) }}
            </h3>
            <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
              {{ t(`${val.i18nKey}.description`) }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- Delivery Methodology -->
    <section
      class="mt-16 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-10 dark:border-[#1E293B] dark:bg-[#111827]"
    >
      <div class="max-w-3xl">
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('about.methodology.eyebrow') }}
        </p>
        <h2 class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
          {{ t('about.methodology.title') }}
        </h2>
        <p class="mt-4 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8 dark:text-[#CBD5E1]">
          {{ t('about.methodology.narrative') }}
        </p>
      </div>

      <ol class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="phase in METHODOLOGY_PHASES"
          :key="phase.id"
          class="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#161F33]"
        >
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] text-sm font-bold text-[#1E3A8A] tabular-nums dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]"
          >
            {{ phase.number }}
          </span>
          <h3 class="mt-4 text-sm font-bold leading-5 text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t(`${phase.i18nKey}.title`) }}
          </h3>
          <p class="mt-2 text-xs leading-5 text-[#475569] sm:text-sm sm:leading-6 dark:text-[#94A3B8]">
            {{ t(`${phase.i18nKey}.description`) }}
          </p>
        </li>
      </ol>
    </section>

    <!-- Founder & Engineering Leadership -->
    <section id="fundador" class="mt-16 scroll-mt-24">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('about.founder.eyebrow') }}
        </p>
        <h2 class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
          {{ t('about.founder.title') }}
        </h2>
      </div>

      <article
        class="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div class="flex items-start gap-4">
            <span
              class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <User class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <div class="max-w-2xl">
              <h3 class="text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl dark:text-[#F8FAFC]">
                {{ founderDisplayName }}
              </h3>
              <p class="mt-1 text-sm font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                {{ t('about.founder.role') }}
              </p>
              <p class="mt-3 text-sm leading-6 text-[#475569] sm:text-base sm:leading-7 dark:text-[#94A3B8]">
                {{ t('about.founder.bio') }}
              </p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
          <a
            :href="BRAND.founder.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155] dark:hover:text-[#93C5FD]"
          >
            <Code2 class="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ t('about.founder.links.github') }}</span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-[#94A3B8]" :stroke-width="1.5" aria-hidden="true" />
          </a>

          <a
            :href="BRAND.founder.portfolioUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155] dark:hover:text-[#93C5FD]"
          >
            <Globe class="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ t('about.founder.links.portfolio') }}</span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-[#94A3B8]" :stroke-width="1.5" aria-hidden="true" />
          </a>

          <a
            :href="`mailto:${BRAND.founder.email}`"
            class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155] dark:hover:text-[#93C5FD]"
          >
            <Mail class="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ BRAND.founder.email }}</span>
          </a>

          <a
            v-if="BRAND.founder.linkedinUrl"
            :href="BRAND.founder.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155] dark:hover:text-[#93C5FD]"
          >
            <span>{{ t('about.founder.links.linkedin') }}</span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-[#475569] dark:text-[#94A3B8]" :stroke-width="1.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </section>

    <!-- Remote-First Model & Operational Base -->
    <section class="mt-16">
      <div class="max-w-2xl">
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('about.remote.eyebrow') }}
        </p>
        <h2 class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
          {{ t('about.remote.title') }}
        </h2>
      </div>

      <div
        class="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div class="flex items-start gap-4">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <Globe class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <div>
              <h3 class="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('about.remote.modelTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
                {{ t('about.remote.modelBody') }}
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
              aria-hidden="true"
            >
              <MapPin class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <div>
              <h3 class="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('about.remote.coverageTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
                {{ t('about.remote.coverageBody') }}
              </p>
            </div>
          </div>
        </div>

        <dl
          class="mt-8 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3 dark:border-[#1E293B]"
        >
          <div
            v-for="ind in REMOTE_INDICATORS"
            :key="ind.id"
            class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]"
          >
            <dt class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              {{ t(ind.labelKey) }}
            </dt>
            <dd class="mt-1 text-2xl font-bold tracking-tight text-[#1D4ED8] tabular-nums dark:text-[#93C5FD]">
              {{ ind.valueKey ? t(ind.valueKey) : ind.value }}
            </dd>
          </div>
        </dl>

        <!-- Official Direct Engineering & Commercial Channels -->
        <div class="mt-8 border-t border-[#E2E8F0] pt-6 dark:border-[#1E293B]">
          <p class="text-xs font-semibold tracking-widest text-[#475569] uppercase dark:text-[#94A3B8]">
            {{ t('about.remote.channels.title') }}
          </p>
          <div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <a
              :href="`mailto:${BRAND.emails.contact}`"
              class="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#161F33] dark:hover:border-[#334155]"
              @click="trackBusinessEvent('email_contact_click', { source: 'about_page' })"
            >
              <Mail class="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
              <div class="min-w-0">
                <p class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  {{ t('about.remote.channels.sales') }}
                </p>
                <p class="mt-0.5 break-all text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ BRAND.emails.contact }}
                </p>
              </div>
            </a>

            <a
              :href="`mailto:${BRAND.emails.support}`"
              class="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#161F33] dark:hover:border-[#334155]"
            >
              <Mail class="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
              <div class="min-w-0">
                <p class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  {{ t('about.remote.channels.support') }}
                </p>
                <p class="mt-0.5 break-all text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ BRAND.emails.support }}
                </p>
              </div>
            </a>

            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#161F33] dark:hover:border-[#334155]"
              @click="trackBusinessEvent('whatsapp_click', { source: 'about_page' })"
            >
              <MessageCircle class="mt-0.5 h-4 w-4 shrink-0 text-[#1B5CF0] dark:text-[#93C5FD]" :stroke-width="1.5" aria-hidden="true" />
              <div class="min-w-0">
                <p class="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  {{ t('about.remote.channels.whatsapp') }}
                </p>
                <p class="mt-0.5 text-sm font-semibold text-[#0E1E36] tabular-nums dark:text-[#F8FAFC]">
                  {{ BRAND.phoneInternational }}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing CTA -->
    <section
      class="mt-16 rounded-2xl bg-[#0E1E36] px-6 py-12 text-center shadow-[0_1px_2px_rgba(14,30,54,0.08)] sm:px-12 dark:border dark:border-[#1E3A8A]/60 dark:bg-[#111827]"
    >
      <div class="mx-auto max-w-2xl">
        <h2 class="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          {{ t('about.cta.title') }}
        </h2>
        <p class="mt-3 text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7">
          {{ t('about.cta.subtitle') }}
        </p>
        <div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <NuxtLink
            :to="localePath('/diagnostico')"
            class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1B5CF0] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1549C7] sm:w-auto dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
          >
            <span>{{ t('about.cta.primary') }}</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </NuxtLink>
          <NuxtLink
            :to="localePath('/casos-de-exito')"
            class="inline-flex h-11 w-full items-center justify-center rounded-lg border border-[#334155] bg-[#1E293B]/60 px-5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#475569] hover:bg-[#1E293B] sm:w-auto"
          >
            {{ t('about.cta.secondary') }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
