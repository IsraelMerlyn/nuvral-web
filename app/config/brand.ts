/**
 * Single source of truth for Nuvral corporate identity, official brand assets,
 * official corporate emails, contact channels, localization metadata, and
 * pending legal placeholders.
 *
 * Remaining fields tagged with [POR COMPLETAR / REVISION LEGAL] (legal entity,
 * RFC, fiscal address) must be confirmed by legal counsel before formal launch.
 */
export const BRAND = {
  name: 'Nuvral',
  domain: 'nuvral.com.mx',
  url: 'https://nuvral.com.mx',
  email: 'contacto@nuvral.com.mx',
  privacyEmail: 'contacto@nuvral.com.mx',
  emails: {
    contact: 'contacto@nuvral.com.mx',
    support: 'soporte@nuvral.com.mx',
    engineering: 'israelmerlyn@nuvral.com.mx',
    leadership: 'israelmerlyn@nuvral.com.mx',
  },
  legalEntity: '[POR COMPLETAR / REVISIÓN LEGAL — Razón Social de Nuvral]',
  rfc: '[POR COMPLETAR / REVISIÓN LEGAL — RFC]',
  fiscalAddress: '[POR COMPLETAR / REVISIÓN LEGAL — Domicilio Fiscal en Oaxaca, México]',
  // Placeholder WhatsApp Business number (replace with production E.164 digits without '+').
  whatsappNumber: '529510000000',
  demoPath: '/diagnostico',
  linkedinUrl: 'https://www.linkedin.com/company/nuvral-mx',
  logoHorizontal: '/brand/nuvral_logo_horizontal.png',
  logoHorizontalWebp: '/brand/nuvral_logo_horizontal.webp',
  logoIcon: '/brand/nuvral_icon_N.png',
  logoIconWebp: '/brand/nuvral_icon_N.webp',
  location: {
    city: 'Oaxaca',
    state: 'Oaxaca',
    country: 'México',
    countryCode: 'MX',
    timezone: 'America/Mexico_City',
    timezoneLabel: 'CST',
  },
  copyrightYear: 2026,
  og: {
    width: 1200,
    height: 630,
    es: '/og-cover-es.png',
    en: '/og-cover-en.png',
  },
} as const

/**
 * Normalizes a base site URL by trimming whitespace and stripping trailing slashes.
 */
export function normalizeSiteUrl(value: string): string {
  const trimmed = value.trim()
  return (trimmed || BRAND.url).replace(/\/+$/, '')
}

/**
 * Builds an encoded WhatsApp Business deep link using the configured number.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`
}

/**
 * Builds a mailto link with encoded subject and body parameters.
 */
export function buildMailtoUrl(
  subject: string,
  body: string,
  recipient: string = BRAND.emails.contact,
): string {
  const params = new URLSearchParams({ subject, body })
  // Replace '+' from URLSearchParams with '%20' for consistent email client rendering.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`
}
