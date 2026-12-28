/**
 * Global reactive cookie consent state with real analytics blocking and
 * Cloudflare Zaraz Consent API synchronization under Mexico's LFPDPPP.
 *
 * Anti-duplicate page_view guarantee:
 * - Returning visitors whose saved consent is restored in initConsent() sync
 *   preferences via zaraz.consent.set(...) WITHOUT calling sendQueuedEvents().
 * - sendQueuedEvents() is invoked strictly once when a user explicitly changes
 *   at least one configured purpose from false/undecided to true during the
 *   current session from the editorial banner or preferences modal.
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

let zarazListenerAttached = false
let latestZarazPayload: Record<string, boolean> | null = null
let pendingQueuedEventsFlush = false
let hasFlushedQueuedEvents = false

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

function buildZarazPayload(
  prefs: CookiePreferences,
  analyticsPurposeId: string,
  marketingPurposeId: string,
): Record<string, boolean> {
  const payload: Record<string, boolean> = {}
  if (analyticsPurposeId) {
    payload[analyticsPurposeId] = prefs.analytics
  }
  if (marketingPurposeId) {
    payload[marketingPurposeId] = prefs.marketing
  }
  return payload
}

function applyZarazConsentNow(
  payload: Record<string, boolean>,
  shouldSendQueuedEvents: boolean,
): void {
  try {
    const consentApi = window.zaraz?.consent
    if (!consentApi || typeof consentApi.set !== 'function') return

    consentApi.set(payload)

    if (shouldSendQueuedEvents && !hasFlushedQueuedEvents) {
      hasFlushedQueuedEvents = true
      consentApi.sendQueuedEvents?.()
    }
  } catch {
    // Fail silently when Zaraz Consent API is unavailable or blocked.
  }
}

function onZarazConsentApiReady(): void {
  zarazListenerAttached = false
  if (!latestZarazPayload) return

  const flushNow = pendingQueuedEventsFlush
  pendingQueuedEventsFlush = false
  applyZarazConsentNow(latestZarazPayload, flushNow)
}

export function useCookieConsent() {
  const config = useRuntimeConfig()

  const preferences = useState<CookiePreferences>('nuvral-cookie-preferences', () => ({
    essential: true,
    analytics: false,
    marketing: false,
    updatedAt: null,
  }))

  const hasDecided = useState<boolean>('nuvral-cookie-has-decided', () => false)
  const isModalOpen = useState<boolean>('nuvral-cookie-modal-open', () => false)
  const isInitialized = useState<boolean>('nuvral-cookie-initialized', () => false)

  function getZarazPurposeIds(): { analyticsPurposeId: string; marketingPurposeId: string } {
    const analyticsPurposeId =
      typeof config.public.zarazAnalyticsPurposeId === 'string'
        ? config.public.zarazAnalyticsPurposeId.trim()
        : ''
    const marketingPurposeId =
      typeof config.public.zarazMarketingPurposeId === 'string'
        ? config.public.zarazMarketingPurposeId.trim()
        : ''

    return { analyticsPurposeId, marketingPurposeId }
  }

  function syncZarazConsent(
    next: CookiePreferences,
    options: { sendQueuedEvents: boolean },
  ): void {
    if (!import.meta.client) return

    const { analyticsPurposeId, marketingPurposeId } = getZarazPurposeIds()
    const payload = buildZarazPayload(next, analyticsPurposeId, marketingPurposeId)

    // No Purpose IDs configured yet: fail silently with zero console noise.
    if (Object.keys(payload).length === 0) return

    latestZarazPayload = payload

    if (window.zaraz?.consent?.APIReady === true) {
      applyZarazConsentNow(payload, options.sendQueuedEvents)
      return
    }

    if (options.sendQueuedEvents) {
      pendingQueuedEventsFlush = true
    } else if (!next.analytics && !next.marketing) {
      // Prevent flushing queued events if the visitor revoked consent before APIReady.
      pendingQueuedEventsFlush = false
    }

    if (!zarazListenerAttached) {
      zarazListenerAttached = true
      document.addEventListener('zarazConsentAPIReady', onZarazConsentApiReady, { once: true })
    }
  }

  function persist(next: CookiePreferences): void {
    const { analyticsPurposeId, marketingPurposeId } = getZarazPurposeIds()
    const wasDecided = hasDecided.value
    const prevAnalytics = wasDecided ? preferences.value.analytics : false
    const prevMarketing = wasDecided ? preferences.value.marketing : false

    const analyticsNewlyGranted = Boolean(analyticsPurposeId) && !prevAnalytics && next.analytics
    const marketingNewlyGranted = Boolean(marketingPurposeId) && !prevMarketing && next.marketing
    const shouldSendQueuedEvents = analyticsNewlyGranted || marketingNewlyGranted

    preferences.value = next
    hasDecided.value = true

    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota or private-mode errors gracefully.
      }

      syncZarazConsent(next, { sendQueuedEvents: shouldSendQueuedEvents })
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

      const restored: CookiePreferences = {
        essential: true,
        analytics,
        marketing,
        updatedAt,
      }

      preferences.value = restored
      hasDecided.value = true

      // Never call sendQueuedEvents() when restoring stored consent on return visits.
      syncZarazConsent(restored, { sendQueuedEvents: false })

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
