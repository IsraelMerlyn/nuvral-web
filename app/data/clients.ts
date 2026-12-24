import type { ProductSlug } from '~/data/products'

/**
 * NDA-compatible client and alliance reference record.
 * Populate logoSrc (e.g. '/clients/tlaxiaco.svg') once official brand usage
 * authorization is confirmed without modifying consuming components.
 */
export interface ClientAlliance {
  readonly id: string
  readonly productSlug: ProductSlug
  readonly logoSrc: string | null
  readonly i18nKey: string
}

export const CLIENTS: readonly ClientAlliance[] = [
  {
    id: 'municipio-tlaxiaco',
    productSlug: 'predicops',
    logoSrc: null,
    i18nKey: 'clients.items.municipio-tlaxiaco',
  },
  {
    id: 'clinica-dental-tlaxiaco',
    productSlug: 'clinic-core',
    logoSrc: null,
    i18nKey: 'clients.items.clinica-dental-tlaxiaco',
  },
  {
    id: 'consultorio-odontologico-tlaxiaco',
    productSlug: 'clinic-core',
    logoSrc: null,
    i18nKey: 'clients.items.consultorio-odontologico-tlaxiaco',
  },
] as const
