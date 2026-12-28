<script setup lang="ts">
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Cloud,
  HardDrive,
  Mail,
  MessageCircle,
  Server,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import { BRAND, buildMailtoUrl, buildWhatsAppUrl } from '~/config/brand'
import {
  PRODUCTS,
  getProductBySlug,
  type DeploymentMode,
} from '~/data/products'
import {
  PRIMARY_SERVICES,
  SPECIALIZED_SERVICES,
  getServiceBySlug,
} from '~/data/services'

/**
 * Interactive Project Diagnostic, Estimator & Direct Booking view (/diagnostico).
 * Preselects products or services from ?producto= / ?servicio=, auto-selects
 * Offline-First for Cove and LoteX, generates the next 3 CST business
 * days dynamically, and prepares a structured summary for WhatsApp or email.
 */
const { t } = useI18n()
const siteUrl = useSiteUrl()
const localePath = useLocalePath()
const route = useRoute()
const { businessDays, timezoneLabel } = useBusinessDays(3)
const { trackBusinessEvent } = useAnalyticsEvents()

function getUsersBucket(count: number): string {
  if (count <= 10) return '1-10'
  if (count <= 50) return '11-50'
  if (count <= 100) return '51-100'
  return '101-200'
}

const TIME_SLOTS = ['10:00 AM', '12:00 PM', '04:00 PM', '06:00 PM'] as const

const DEPLOYMENT_META: readonly { id: DeploymentMode; icon: Component }[] = [
  { id: 'saas', icon: Cloud },
  { id: 'on-premise', icon: Server },
  { id: 'offline', icon: HardDrive },
]

function resolveInitialSelection(): string {
  const rawProduct = Array.isArray(route.query.producto)
    ? route.query.producto[0]
    : route.query.producto
  if (typeof rawProduct === 'string') {
    const prod = getProductBySlug(rawProduct)
    if (prod) {
      return `product:${prod.slug}`
    }
  }

  const rawService = Array.isArray(route.query.servicio)
    ? route.query.servicio[0]
    : route.query.servicio
  if (typeof rawService === 'string') {
    if (rawService === 'revision-legal') {
      return 'service:revision-legal'
    }
    const svc = getServiceBySlug(rawService)
    if (svc) {
      return `service:${svc.slug}`
    }
  }

  return 'product:predicops'
}

const selectionKey = ref<string>(resolveInitialSelection())
const deploymentMode = ref<DeploymentMode>('on-premise')
const userCount = ref<number>(15)

const selectedDateIso = ref<string>('')
const selectedTimeSlot = ref<string>(TIME_SLOTS[0])
const organization = ref<string>('')
const contact = ref<string>('')

const touchedOrganization = ref(false)
const touchedContact = ref(false)
const attemptedSubmit = ref(false)
const isSubmitted = ref(false)

const organizationInputRef = ref<HTMLInputElement | null>(null)
const contactInputRef = ref<HTMLInputElement | null>(null)

const isNativeOfflineProduct = computed(
  () => selectionKey.value === 'product:cove' || selectionKey.value === 'product:lotex',
)

function applyDefaultDeployment(key: string): void {
  if (key.startsWith('product:')) {
    const prod = getProductBySlug(key.slice('product:'.length))
    if (prod) {
      deploymentMode.value = prod.defaultDeployment
    }
  } else if (key.startsWith('service:')) {
    const slug = key.slice('service:'.length)
    const svc = getServiceBySlug(slug)
    deploymentMode.value = svc ? svc.defaultDeployment : 'on-premise'
  }
}

// Initialize default deployment and business day immediately.
applyDefaultDeployment(selectionKey.value)

watchEffect(() => {
  if (!selectedDateIso.value && businessDays.value.length > 0) {
    selectedDateIso.value = businessDays.value[0]!.isoDate
  }
})

watch(selectionKey, (nextKey) => {
  applyDefaultDeployment(nextKey)
})

const selectedItemLabel = computed<string>(() => {
  if (selectionKey.value.startsWith('product:')) {
    const prod = getProductBySlug(selectionKey.value.slice('product:'.length))
    return prod ? prod.name : PRODUCTS[0]!.name
  }
  const slug = selectionKey.value.slice('service:'.length)
  return t(`services.items.${slug}.title`)
})

const estimatedDelivery = computed<string>(() => {
  if (
    selectionKey.value === 'product:cedix' ||
    selectionKey.value === 'service:correos-oficina' ||
    selectionKey.value === 'service:seo-local' ||
    selectionKey.value === 'service:poliza-soporte'
  ) {
    return t('diagnostic.step1.deliveryTiers.fast')
  }
  if (selectionKey.value === 'service:sitios-b2b') {
    return userCount.value <= 40
      ? t('diagnostic.step1.deliveryTiers.fast')
      : t('diagnostic.step1.deliveryTiers.standard')
  }
  if (selectionKey.value === 'service:software-apps-medida') {
    return userCount.value <= 50
      ? t('diagnostic.step1.deliveryTiers.standard')
      : t('diagnostic.step1.deliveryTiers.extended')
  }
  if (deploymentMode.value === 'offline' && userCount.value <= 10) {
    return t('diagnostic.step1.deliveryTiers.fast')
  }
  if (deploymentMode.value === 'on-premise' || userCount.value > 80) {
    return userCount.value > 80
      ? t('diagnostic.step1.deliveryTiers.extended')
      : t('diagnostic.step1.deliveryTiers.standard')
  }
  return userCount.value <= 25
    ? t('diagnostic.step1.deliveryTiers.fast')
    : t('diagnostic.step1.deliveryTiers.standard')
})

const recommendedArchitecture = computed<string>(() => {
  if (selectionKey.value === 'product:cedix') {
    return t('diagnostic.step1.architectureNotes.cfdi-saas')
  }
  if (selectionKey.value === 'service:whatsapp-ia') {
    return t('diagnostic.step1.architectureNotes.whatsapp-ai')
  }
  if (selectionKey.value === 'service:sitios-b2b') {
    return t('diagnostic.step1.architectureNotes.web-turnkey')
  }
  if (selectionKey.value === 'service:correos-oficina') {
    return t('diagnostic.step1.architectureNotes.corporate-email')
  }
  if (selectionKey.value === 'service:seo-local') {
    return t('diagnostic.step1.architectureNotes.local-seo')
  }
  if (selectionKey.value === 'service:software-apps-medida') {
    return deploymentMode.value === 'offline'
      ? t('diagnostic.step1.architectureNotes.mobile-offline')
      : t('diagnostic.step1.architectureNotes.mobile-online')
  }
  if (deploymentMode.value === 'offline') {
    return userCount.value <= 5
      ? t('diagnostic.step1.architectureNotes.offline-single')
      : t('diagnostic.step1.architectureNotes.offline-multi')
  }
  if (deploymentMode.value === 'on-premise') {
    return userCount.value <= 50
      ? t('diagnostic.step1.architectureNotes.onprem-small')
      : t('diagnostic.step1.architectureNotes.onprem-scale')
  }
  return userCount.value <= 40
    ? t('diagnostic.step1.architectureNotes.saas-small')
    : t('diagnostic.step1.architectureNotes.saas-scale')
})

const selectedDayObject = computed(() =>
  businessDays.value.find((day) => day.isoDate === selectedDateIso.value) ?? businessDays.value[0],
)

const organizationError = computed<string | null>(() => {
  if (!touchedOrganization.value && !attemptedSubmit.value) return null
  return organization.value.trim().length > 0
    ? null
    : t('diagnostic.step2.errors.organizationRequired')
})

const contactError = computed<string | null>(() => {
  if (!touchedContact.value && !attemptedSubmit.value) return null
  const trimmed = contact.value.trim()
  if (!trimmed) return t('diagnostic.step2.errors.contactRequired')

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  const digits = trimmed.replace(/\D/g, '')
  const isPhone = digits.length >= 10

  return isEmail || isPhone ? null : t('diagnostic.step2.errors.contactInvalid')
})

const formattedSummaryText = computed<string>(() =>
  t('diagnostic.confirmation.messageTemplate', {
    item: selectedItemLabel.value,
    deployment: t(`diagnostic.step1.deploymentOptions.${deploymentMode.value}`),
    users: String(userCount.value),
    date: selectedDayObject.value?.fullLabel ?? selectedDateIso.value,
    time: `${selectedTimeSlot.value} ${timezoneLabel}`,
    organization: organization.value.trim(),
    contact: contact.value.trim(),
  }),
)

const whatsappSummaryUrl = computed(() => buildWhatsAppUrl(formattedSummaryText.value))
const mailtoSummaryUrl = computed(() =>
  buildMailtoUrl(
    t('diagnostic.confirmation.emailSubject', { item: selectedItemLabel.value }),
    formattedSummaryText.value,
    BRAND.emails.contact,
  ),
)

function handleSubmit(): void {
  attemptedSubmit.value = true
  touchedOrganization.value = true
  touchedContact.value = true

  if (organizationError.value) {
    organizationInputRef.value?.focus()
    return
  }
  if (contactError.value) {
    contactInputRef.value?.focus()
    return
  }

  isSubmitted.value = true

  trackBusinessEvent('diagnostic_submit', {
    solution: selectionKey.value,
    deployment: deploymentMode.value,
    users_bucket: getUsersBucket(userCount.value),
  })
}

useSeoMeta({
  title: () => t('seo.diagnosticTitle'),
  description: () => t('seo.diagnosticDescription'),
  ogTitle: () => `${t('seo.diagnosticTitle')} | ${BRAND.legalBrandName}`,
  ogDescription: () => t('seo.diagnosticDescription'),
  twitterTitle: () => `${t('seo.diagnosticTitle')} | ${BRAND.legalBrandName}`,
  twitterDescription: () => t('seo.diagnosticDescription'),
})

useServiceSchema(() => ({
  key: 'technical-diagnostic-demo',
  name: t('seo.diagnosticTitle'),
  description: t('seo.diagnosticDescription'),
  serviceType: 'Technical Architecture Diagnostic and Demo',
  url: `${siteUrl.value}${localePath('/diagnostico')}`,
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
          {{ t('seo.diagnosticTitle') }}
        </li>
      </ol>
    </nav>

    <!-- Header -->
    <header class="mt-6 max-w-3xl">
      <h1
        class="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.625rem] lg:leading-tight dark:text-[#F8FAFC]"
      >
        {{ t('diagnostic.pageTitle') }}
      </h1>
      <p class="mt-4 text-base leading-7 text-[#475569] sm:text-lg dark:text-[#94A3B8]">
        {{ t('diagnostic.pageSubtitle') }}
      </p>
    </header>

    <!-- 2-Column Interactive Grid -->
    <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
      <!-- STEP 01: Operational Diagnostic -->
      <section
        class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-6 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('diagnostic.step1.eyebrow') }}
        </p>
        <h2 class="mt-2 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]">
          {{ t('diagnostic.step1.title') }}
        </h2>

        <div class="mt-6 space-y-6">
          <!-- Platform / Service Select -->
          <div>
            <label
              for="diagnostic-selection"
              class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {{ t('diagnostic.step1.selectionLabel') }}
            </label>
            <select
              id="diagnostic-selection"
              v-model="selectionKey"
              class="mt-2 block h-11 w-full rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-sm text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors focus:border-[#1D4ED8] focus:outline-none dark:border-[#334155] dark:bg-[#161F33] dark:text-[#F8FAFC]"
            >
              <optgroup :label="t('diagnostic.step1.platformsGroup')">
                <option
                  v-for="product in PRODUCTS"
                  :key="product.slug"
                  :value="`product:${product.slug}`"
                >
                  {{ product.name }} — {{ t(`${product.i18nKey}.sector`) }}
                </option>
              </optgroup>
              <optgroup :label="t('diagnostic.step1.servicesGroup')">
                <option
                  v-for="service in PRIMARY_SERVICES"
                  :key="service.slug"
                  :value="`service:${service.slug}`"
                >
                  {{ t(`${service.i18nKey}.title`) }}
                </option>
              </optgroup>
              <optgroup :label="t('diagnostic.step1.specializedServicesGroup')">
                <option
                  v-for="service in SPECIALIZED_SERVICES"
                  :key="service.slug"
                  :value="`service:${service.slug}`"
                >
                  {{ t(`${service.i18nKey}.title`) }}
                </option>
                <option value="service:revision-legal">
                  {{ t('services.items.revision-legal.title') }}
                </option>
              </optgroup>
            </select>
          </div>

          <!-- Deployment Mode Selector -->
          <div>
            <span class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {{ t('diagnostic.step1.deploymentLabel') }}
            </span>
            <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="group" :aria-label="t('diagnostic.step1.deploymentLabel')">
              <button
                v-for="mode in DEPLOYMENT_META"
                :key="mode.id"
                type="button"
                :aria-pressed="deploymentMode === mode.id"
                class="flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-colors"
                :class="
                  deploymentMode === mode.id
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A] dark:border-[#3B82F6] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#94A3B8] dark:hover:border-[#334155] dark:hover:text-[#F8FAFC]'
                "
                @click="deploymentMode = mode.id"
              >
                <component :is="mode.icon" class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
                <span class="text-xs font-semibold leading-4">
                  {{ t(`diagnostic.step1.deploymentOptions.${mode.id}`) }}
                </span>
              </button>
            </div>
            <p
              v-if="isNativeOfflineProduct"
              class="mt-2 text-xs font-medium text-[#065F46] dark:text-[#6EE7B7]"
            >
              {{ t('diagnostic.step1.offlineNotice') }}
            </p>
          </div>

          <!-- Users / Workstations Range Slider -->
          <div>
            <div class="flex items-center justify-between gap-2">
              <label
                for="diagnostic-users"
                class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {{ t('diagnostic.step1.usersLabel') }}
              </label>
              <span
                class="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-sm font-bold text-[#1E3A8A] tabular-nums dark:border-[#1E3A8A]/70 dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]"
              >
                {{ userCount }} {{ t('diagnostic.step1.usersUnit') }}
              </span>
            </div>
            <input
              id="diagnostic-users"
              v-model.number="userCount"
              type="range"
              min="1"
              max="200"
              step="1"
              class="mt-3 h-2 w-full cursor-pointer accent-[#1D4ED8] dark:accent-[#3B82F6]"
            >
            <div class="mt-1 flex justify-between text-xs text-[#475569] tabular-nums dark:text-[#94A3B8]">
              <span>1</span>
              <span>50</span>
              <span>100</span>
              <span>200</span>
            </div>
          </div>

          <!-- Preliminary Diagnostic Summary Card -->
          <div
            class="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#161F33]"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
              <h3 class="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('diagnostic.step1.summaryTitle') }}
              </h3>
              <UiBaseBadge variant="status">
                {{ t('common.cfdiInvoice') }}
              </UiBaseBadge>
            </div>

            <dl class="mt-4 space-y-3 text-sm">
              <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt class="text-[#475569] dark:text-[#94A3B8]">
                  {{ t('diagnostic.step1.deliveryLabel') }}
                </dt>
                <dd class="font-semibold text-[#0F172A] tabular-nums dark:text-[#F8FAFC]">
                  {{ estimatedDelivery }}
                </dd>
              </div>
              <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt class="shrink-0 text-[#475569] dark:text-[#94A3B8]">
                  {{ t('diagnostic.step1.architectureLabel') }}
                </dt>
                <dd class="font-semibold text-[#0F172A] sm:text-right dark:text-[#F8FAFC]">
                  {{ recommendedArchitecture }}
                </dd>
              </div>
              <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt class="text-[#475569] dark:text-[#94A3B8]">
                  {{ t('diagnostic.step1.pilotLabel') }}
                </dt>
                <dd class="font-semibold text-[#065F46] tabular-nums dark:text-[#6EE7B7]">
                  {{ t('diagnostic.step1.pilotValue') }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- STEP 02: Direct Booking / Confirmation -->
      <section
        class="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-6 dark:border-[#1E293B] dark:bg-[#111827]"
      >
        <p class="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase dark:text-[#93C5FD]">
          {{ t('diagnostic.step2.eyebrow') }}
        </p>

        <template v-if="!isSubmitted">
          <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]">
              {{ t('diagnostic.step2.title') }}
            </h2>
          </div>

          <p class="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            <Clock class="h-3.5 w-3.5" :stroke-width="1.5" aria-hidden="true" />
            <span>{{ t('diagnostic.step2.timezoneNote') }}</span>
          </p>

          <form class="mt-6 space-y-6" novalidate @submit.prevent="handleSubmit">
            <!-- Dynamic Next 3 Business Days -->
            <div>
              <span class="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <CalendarDays class="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ t('diagnostic.step2.dateLabel') }}</span>
              </span>

              <div class="mt-2.5 grid grid-cols-3 gap-2.5" role="group" :aria-label="t('diagnostic.step2.dateLabel')">
                <button
                  v-for="day in businessDays"
                  :key="day.isoDate"
                  type="button"
                  :aria-pressed="selectedDateIso === day.isoDate"
                  class="flex cursor-pointer flex-col items-center rounded-xl border px-2 py-3 text-center transition-colors"
                  :class="
                    selectedDateIso === day.isoDate
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A] dark:border-[#3B82F6] dark:bg-[rgba(30,58,138,0.35)] dark:text-[#93C5FD]'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#94A3B8] dark:hover:border-[#334155]'
                  "
                  @click="selectedDateIso = day.isoDate"
                >
                  <span class="text-[11px] font-semibold uppercase">{{ day.weekdayShort }}</span>
                  <span class="mt-0.5 text-xl font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                    {{ day.dayNumber }}
                  </span>
                  <span class="text-[11px] font-medium capitalize">{{ day.monthShort }}</span>
                </button>
              </div>
            </div>

            <!-- 4 Time Slots (CST) -->
            <div>
              <span class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('diagnostic.step2.timeLabel') }}
              </span>
              <div class="mt-2.5 grid grid-cols-2 gap-2.5" role="group" :aria-label="t('diagnostic.step2.timeLabel')">
                <button
                  v-for="slot in TIME_SLOTS"
                  :key="slot"
                  type="button"
                  :aria-pressed="selectedTimeSlot === slot"
                  class="cursor-pointer rounded-lg border px-3 py-2.5 text-sm font-semibold tabular-nums transition-colors"
                  :class="
                    selectedTimeSlot === slot
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-[#FFFFFF] dark:border-[#2563EB] dark:bg-[#2563EB]'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#E2E8F0] dark:hover:border-[#334155]'
                  "
                  @click="selectedTimeSlot = slot"
                >
                  {{ slot }}
                </button>
              </div>
            </div>

            <!-- Organization Input -->
            <div>
              <label
                for="booking-organization"
                class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {{ t('diagnostic.step2.organizationLabel') }}
              </label>
              <input
                id="booking-organization"
                ref="organizationInputRef"
                v-model="organization"
                type="text"
                required
                autocomplete="organization"
                :placeholder="t('diagnostic.step2.organizationPlaceholder')"
                :aria-invalid="organizationError ? 'true' : 'false'"
                :aria-describedby="organizationError ? 'booking-org-error' : undefined"
                class="mt-2 block h-11 w-full rounded-lg border bg-[#FFFFFF] px-3 text-sm text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors focus:outline-none dark:bg-[#161F33] dark:text-[#F8FAFC]"
                :class="
                  organizationError
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#CBD5E1] focus:border-[#1D4ED8] dark:border-[#334155]'
                "
                @blur="touchedOrganization = true"
              >
              <p
                v-if="organizationError"
                id="booking-org-error"
                class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
              >
                <AlertCircle class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ organizationError }}</span>
              </p>
            </div>

            <!-- Contact Input -->
            <div>
              <label
                for="booking-contact"
                class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {{ t('diagnostic.step2.contactLabel') }}
              </label>
              <input
                id="booking-contact"
                ref="contactInputRef"
                v-model="contact"
                type="text"
                required
                autocomplete="email"
                :placeholder="t('diagnostic.step2.contactPlaceholder')"
                :aria-invalid="contactError ? 'true' : 'false'"
                :aria-describedby="contactError ? 'booking-contact-error' : undefined"
                class="mt-2 block h-11 w-full rounded-lg border bg-[#FFFFFF] px-3 text-sm text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors focus:outline-none dark:bg-[#161F33] dark:text-[#F8FAFC]"
                :class="
                  contactError
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#CBD5E1] focus:border-[#1D4ED8] dark:border-[#334155]'
                "
                @blur="touchedContact = true"
              >
              <p
                v-if="contactError"
                id="booking-contact-error"
                class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
              >
                <AlertCircle class="h-3.5 w-3.5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                <span>{{ contactError }}</span>
              </p>
            </div>

            <button
              type="submit"
              class="flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#1D4ED8] px-5 text-sm font-semibold text-[#FFFFFF] shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            >
              {{ t('diagnostic.step2.submitButton') }}
            </button>
          </form>
        </template>

        <!-- Confirmation State -->
        <div v-else class="mt-3 space-y-6">
          <div class="flex items-start gap-3">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#065F46] ring-1 ring-[#A7F3D0] dark:bg-[rgba(6,95,70,0.25)] dark:text-[#6EE7B7] dark:ring-[#065F46]/60"
              aria-hidden="true"
            >
              <CheckCircle2 class="h-5 w-5" :stroke-width="1.5" />
            </span>
            <div>
              <UiBaseBadge variant="status">
                {{ t('diagnostic.confirmation.badge') }}
              </UiBaseBadge>
              <h2 class="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('diagnostic.confirmation.title') }}
              </h2>
              <p class="mt-1.5 text-sm leading-6 text-[#475569] dark:text-[#94A3B8]">
                {{ t('diagnostic.confirmation.subtitle') }}
              </p>
            </div>
          </div>

          <dl
            class="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm dark:divide-[#1E293B] dark:border-[#1E293B] dark:bg-[#161F33]"
          >
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.selectedItemLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{{ selectedItemLabel }}</dd>
            </div>
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.deploymentLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t(`diagnostic.step1.deploymentOptions.${deploymentMode}`) }}
              </dd>
            </div>
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.usersLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] tabular-nums dark:text-[#F8FAFC]">
                {{ userCount }} {{ t('diagnostic.step1.usersUnit') }}
              </dd>
            </div>
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.scheduleLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] tabular-nums dark:text-[#F8FAFC]">
                {{ selectedDayObject?.fullLabel }} · {{ selectedTimeSlot }} {{ timezoneLabel }}
              </dd>
            </div>
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.organizationLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{{ organization.trim() }}</dd>
            </div>
            <div class="flex justify-between gap-4 py-2.5">
              <dt class="text-[#475569] dark:text-[#94A3B8]">{{ t('diagnostic.confirmation.contactLabel') }}</dt>
              <dd class="text-right font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{{ contact.trim() }}</dd>
            </div>
          </dl>

          <div class="space-y-3">
            <a
              :href="whatsappSummaryUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
              @click="trackBusinessEvent('whatsapp_click', { source: 'diagnostic_confirmation' })"
            >
              <MessageCircle class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ t('diagnostic.confirmation.sendWhatsApp') }}</span>
            </a>

            <a
              :href="mailtoSummaryUrl"
              class="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
              @click="trackBusinessEvent('email_contact_click', { source: 'diagnostic_confirmation' })"
            >
              <Mail class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ t('diagnostic.confirmation.sendEmail') }}</span>
            </a>

            <button
              type="button"
              class="w-full cursor-pointer py-2 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#93C5FD]"
              @click="isSubmitted = false"
            >
              {{ t('diagnostic.confirmation.editRequest') }}
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
