export type BusinessEventName =
  | 'whatsapp_click'
  | 'email_contact_click'
  | 'diagnostic_submit'

export type BusinessEventPayload = Record<string, string | number | boolean>

declare global {
  interface Window {
    zaraz?: {
      track: (eventName: string, properties?: BusinessEventPayload) => void
    }
  }
}

/**
 * Lightweight conversion event dispatcher backed by Cloudflare Zaraz (0 KB gtag.js).
 * Events fire strictly on the client when Cloudflare Zaraz is loaded AND the user
 * has explicitly granted analytics consent in useCookieConsent (LFPDPPP compliance).
 */
export function useAnalyticsEvents() {
  const { preferences } = useCookieConsent()

  function trackBusinessEvent(
    eventName: BusinessEventName,
    payload?: BusinessEventPayload,
  ): void {
    if (!import.meta.client) return
    if (!preferences.value.analytics) return

    try {
      if (typeof window.zaraz?.track === 'function') {
        window.zaraz.track(eventName, payload)
      }
    } catch {
      // Fail silently when Zaraz is inactive or blocked by client settings.
    }
  }

  return {
    trackBusinessEvent,
  }
}
