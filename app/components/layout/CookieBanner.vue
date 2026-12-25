<script setup lang="ts">
import { Cookie, X } from 'lucide-vue-next'

/**
 * Discreet bottom-left cookie banner paired with a native <dialog> preferences modal.
 * Uses showModal() for built-in top layer, focus containment, Escape dismissal,
 * and focus restoration without mutating body overflow.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const {
  preferences,
  hasDecided,
  isModalOpen,
  isInitialized,
  initConsent,
  acceptAll,
  acceptEssentialOnly,
  savePreferences,
  openPreferencesModal,
  closePreferencesModal,
} = useCookieConsent()

const dialogRef = ref<HTMLDialogElement | null>(null)
const draftAnalytics = ref(false)
const draftMarketing = ref(false)
let pressedOutside = false
let idleHandle: number | null = null
let fallbackTimer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  // Defer non-critical fixed banner initialization until main thread is idle.
  if ('requestIdleCallback' in window) {
    idleHandle = window.requestIdleCallback(() => {
      idleHandle = null
      initConsent()
    }, { timeout: 800 })
  } else {
    fallbackTimer = setTimeout(() => {
      fallbackTimer = null
      initConsent()
    }, 150)
  }
})

onUnmounted(() => {
  if (idleHandle !== null && 'cancelIdleCallback' in window) {
    window.cancelIdleCallback(idleHandle)
    idleHandle = null
  }
  if (fallbackTimer !== null) {
    clearTimeout(fallbackTimer)
    fallbackTimer = null
  }
})

watch(isModalOpen, (open) => {
  const dialog = dialogRef.value
  if (!dialog) return

  if (open) {
    draftAnalytics.value = preferences.value.analytics
    draftMarketing.value = preferences.value.marketing
    if (!dialog.open) {
      dialog.showModal()
    }
  } else if (dialog.open) {
    dialog.close()
  }
})

function onDialogClose(): void {
  closePreferencesModal()
}

function isPointerOutside(event: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

function onDialogPointerDown(event: PointerEvent): void {
  const dialog = dialogRef.value
  if (!dialog) return
  pressedOutside = isPointerOutside(event, dialog)
}

function onDialogPointerUp(event: PointerEvent): void {
  const dialog = dialogRef.value
  if (!dialog || !pressedOutside) return
  pressedOutside = false
  if (isPointerOutside(event, dialog)) {
    closePreferencesModal()
  }
}

function handleSave(): void {
  savePreferences({
    analytics: draftAnalytics.value,
    marketing: draftMarketing.value,
  })
}
</script>

<template>
  <ClientOnly>
    <aside
      v-if="isInitialized && !hasDecided && !isModalOpen"
      class="no-print fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-[#1E293B] dark:bg-[#111827] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      :aria-label="t('cookies.bannerLabel')"
    >
      <div class="flex items-start gap-3">
        <span
          class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] text-[#1D4ED8] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#93C5FD]"
          aria-hidden="true"
        >
          <Cookie class="h-4 w-4" :stroke-width="1.5" />
        </span>
        <div class="min-w-0 flex-1">
          <h2 class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {{ t('cookies.bannerTitle') }}
          </h2>
          <p class="mt-1 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
            {{ t('cookies.bannerDescription') }}
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="cursor-pointer rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
              @click="acceptAll"
            >
              {{ t('cookies.acceptAll') }}
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#161F33] dark:text-[#F8FAFC] dark:hover:border-[#334155]"
              @click="acceptEssentialOnly"
            >
              {{ t('cookies.essentialOnly') }}
            </button>
            <button
              type="button"
              class="cursor-pointer px-1 py-1.5 text-xs font-medium text-[#1D4ED8] underline-offset-4 hover:underline dark:text-[#93C5FD]"
              @click="openPreferencesModal"
            >
              {{ t('cookies.configure') }}
            </button>
          </div>
        </div>
      </div>
    </aside>

    <dialog
      ref="dialogRef"
      closedby="any"
      class="no-print m-auto w-[calc(100vw-2rem)] max-w-lg rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-0 text-[#0F172A] shadow-2xl dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC]"
      aria-labelledby="cookie-modal-title"
      @close="onDialogClose"
      @pointerdown="onDialogPointerDown"
      @pointerup="onDialogPointerUp"
    >
      <div class="p-6">
        <div class="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
          <div>
            <h1
              id="cookie-modal-title"
              class="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {{ t('cookies.modalTitle') }}
            </h1>
            <p class="mt-1 text-sm leading-5 text-[#475569] dark:text-[#94A3B8]">
              {{ t('cookies.modalDescription') }}
              <NuxtLink
                :to="localePath('/legal/cookies')"
                class="ml-1 font-medium text-[#1D4ED8] underline-offset-2 hover:underline dark:text-[#93C5FD]"
                @click="closePreferencesModal"
              >
                {{ t('legal.docs.cookies.navLabel') }}
              </NuxtLink>
            </p>
          </div>
          <button
            type="button"
            autofocus
            class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:text-[#0F172A] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
            :aria-label="t('common.close')"
            @click="closePreferencesModal"
          >
            <X class="h-4 w-4" :stroke-width="1.5" aria-hidden="true" />
          </button>
        </div>

        <div class="mt-5 space-y-3">
          <div
            class="flex items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#161F33]"
          >
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {{ t('cookies.categories.essential.title') }}
                </h2>
                <UiBaseBadge variant="status">{{ t('common.alwaysActive') }}</UiBaseBadge>
              </div>
              <p class="mt-1 text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
                {{ t('cookies.categories.essential.description') }}
              </p>
            </div>
            <input
              type="checkbox"
              checked
              disabled
              class="mt-1 h-4 w-4 shrink-0 rounded border-[#CBD5E1] opacity-70"
              :aria-label="t('cookies.categories.essential.title')"
            >
          </div>

          <label
            class="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <span>
              <span class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('cookies.categories.analytics.title') }}
              </span>
              <span class="mt-1 block text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
                {{ t('cookies.categories.analytics.description') }}
              </span>
            </span>
            <input
              v-model="draftAnalytics"
              type="checkbox"
              class="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-[#CBD5E1]"
            >
          </label>

          <label
            class="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 transition-colors hover:border-[#CBD5E1] dark:border-[#1E293B] dark:bg-[#111827] dark:hover:border-[#334155]"
          >
            <span>
              <span class="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {{ t('cookies.categories.marketing.title') }}
              </span>
              <span class="mt-1 block text-xs leading-5 text-[#475569] dark:text-[#94A3B8]">
                {{ t('cookies.categories.marketing.description') }}
              </span>
            </span>
            <input
              v-model="draftMarketing"
              type="checkbox"
              class="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-[#CBD5E1]"
            >
          </label>
        </div>

        <div class="mt-6 flex flex-col-reverse gap-2 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end dark:border-[#1E293B]">
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:border-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#161F33]"
            @click="acceptEssentialOnly"
          >
            {{ t('cookies.essentialOnly') }}
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#161F33] dark:text-[#F8FAFC]"
            @click="handleSave"
          >
            {{ t('cookies.savePreferences') }}
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            @click="acceptAll"
          >
            {{ t('cookies.acceptAll') }}
          </button>
        </div>
      </div>
    </dialog>
  </ClientOnly>
</template>
