/**
 * Global reactive cookie consent state with real analytics blocking.
 * No analytics script callback is ever invoked until analytics === true.
 */
export interface CookiePreferences {
  essential: true
  analytics: boolean
  marketing: boolean
  updatedAt: string | null
}

const STORAGE_KEY = 'nuvral-cookie-consent-v1'
const analyticsCallbacks = new Set<() => void>()
const executedAnalyticsCallbacks = new WeakSet<() => void>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function flushAnalyticsCallbacks(): void {
  for (const callback of analyticsCallbacks) {
    if (!executedAnalyticsCallbacks.has(callback)) {
      executedAnalyticsCallbacks.add(callback)
      callback()
    }
  }
}

export function useCookieConsent() {
  const preferences = useState<CookiePreferences>('nuvral-cookie-preferences', () => ({
    essential: true,
    analytics: false,
    marketing: false,
    updatedAt: null,
  }))

  const hasDecided = useState<boolean>('nuvral-cookie-has-decided', () => false)
  const isModalOpen = useState<boolean>('nuvral-cookie-modal-open', () => false)
  const isInitialized = useState<boolean>('nuvral-cookie-initialized', () => false)

  function persist(next: CookiePreferences): void {
    preferences.value = next
    hasDecided.value = true

    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota or private-mode errors gracefully.
      }
    }

    if (next.analytics) {
      flushAnalyticsCallbacks()
    }
  }

  function initConsent(): void {
    if (!import.meta.client || isInitialized.value) return
    isInitialized.value = true

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return

      const parsed: unknown = JSON.parse(raw)
      if (!isRecord(parsed)) return

      const analytics = parsed.analytics === true
      const marketing = parsed.marketing === true
      const updatedAt = typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null

      preferences.value = {
        essential: true,
        analytics,
        marketing,
        updatedAt,
      }
      hasDecided.value = true

      if (analytics) {
        flushAnalyticsCallbacks()
      }
    } catch {
      // Malformed storage keeps default opt-out posture and prompts again.
    }
  }

  function acceptAll(): void {
    persist({
      essential: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    })
    isModalOpen.value = false
  }

  function acceptEssentialOnly(): void {
    persist({
      essential: true,
      analytics: false,
      marketing: false,
      updatedAt: new Date().toISOString(),
    })
    isModalOpen.value = false
  }

  function savePreferences(selection: { analytics: boolean; marketing: boolean }): void {
    persist({
      essential: true,
      analytics: selection.analytics,
      marketing: selection.marketing,
      updatedAt: new Date().toISOString(),
    })
    isModalOpen.value = false
  }

  function openPreferencesModal(): void {
    isModalOpen.value = true
  }

  function closePreferencesModal(): void {
    isModalOpen.value = false
  }

  /**
   * Registers a callback that runs strictly once analytics consent is granted.
   */
  function onAnalyticsConsent(callback: () => void): void {
    analyticsCallbacks.add(callback)
    if (import.meta.client && preferences.value.analytics) {
      flushAnalyticsCallbacks()
    }
  }

  return {
    preferences: readonly(preferences),
    hasDecided: readonly(hasDecided),
    isModalOpen: readonly(isModalOpen),
    isInitialized: readonly(isInitialized),
    initConsent,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    openPreferencesModal,
    closePreferencesModal,
    onAnalyticsConsent,
  }
}
