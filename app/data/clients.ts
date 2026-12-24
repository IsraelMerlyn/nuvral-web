import type { ProductSlug } from '~/data/products'
import type { ServiceSlug } from '~/data/services'

export type ClientSectorIcon =
  | 'landmark'
  | 'heart-handshake'
  | 'building-2'
  | 'stethoscope'

/**
 * Production client and alliance record.
 * Local optimized WebP assets live under public/clients/ (zero hotlinking).
 * Explicit width/height dimensions prevent layout shifts (CLS = 0).
 */
export interface ClientAlliance {
  readonly id: string
  readonly productSlug?: ProductSlug
  readonly serviceSlug?: ServiceSlug
  readonly logoSrc: string | null
  readonly logoWidth?: number
  readonly logoHeight?: number
  readonly logoSurface?: 'light' | 'dark'
  readonly fallbackIcon: ClientSectorIcon
  readonly i18nKey: string
}

export const CLIENTS: readonly ClientAlliance[] = [
  {
    id: 'municipio-tlaxiaco',
    productSlug: 'predicops',
    logoSrc: '/clients/municipio-tlaxiaco.webp',
    logoWidth: 198,
    logoHeight: 112,
    logoSurface: 'light',
    fallbackIcon: 'landmark',
    i18nKey: 'clients.items.municipio-tlaxiaco',
  },
  {
    id: 'dif-tlaxiaco',
    productSlug: 'clinic-core',
    logoSrc: '/clients/dif-tlaxiaco.webp',
    logoWidth: 197,
    logoHeight: 112,
    logoSurface: 'light',
    fallbackIcon: 'heart-handshake',
    i18nKey: 'clients.items.dif-tlaxiaco',
  },
  {
    id: 'sebim-desarrollos',
    serviceSlug: 'apps-moviles',
    logoSrc: '/clients/sebim-desarrollos.webp',
    logoWidth: 102,
    logoHeight: 112,
    logoSurface: 'dark',
    fallbackIcon: 'building-2',
    i18nKey: 'clients.items.sebim-desarrollos',
  },
  {
    id: 'clinicas-dentales-tlaxiaco',
    productSlug: 'clinic-core',
    logoSrc: null,
    fallbackIcon: 'stethoscope',
    i18nKey: 'clients.items.clinicas-dentales-tlaxiaco',
  },
] as const
