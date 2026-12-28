export type ZarazEventPayload = Record<string, string | number | boolean>

export interface ZarazConsentApi {
  APIReady?: boolean
  modal?: boolean
  set: (preferences: Record<string, boolean>) => void
  getAll?: () => Record<string, boolean>
  sendQueuedEvents?: () => void
}

export interface ZarazApi {
  track: (eventName: string, properties?: ZarazEventPayload) => void
  consent?: ZarazConsentApi
}

declare global {
  interface Window {
    zaraz?: ZarazApi
  }
}

export {}
