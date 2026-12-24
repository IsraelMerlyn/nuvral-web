/**
 * Single source of truth for KADRO corporate identity, contact channels,
 * localization metadata, and pending legal placeholders.
 *
 * All placeholder fields tagged with [POR COMPLETAR / REVISION LEGAL] must be
 * confirmed by legal counsel before production launch.
 */
export const BRAND = {
  name: 'KADRO',
  domain: 'kadro.mx',
  url: 'https://kadro.mx',
  email: 'contacto@kadro.mx',
  privacyEmail: '[POR COMPLETAR / REVISIÓN LEGAL — privacidad@kadro.mx]',
  legalEntity: '[POR COMPLETAR / REVISIÓN LEGAL — Razón Social de KADRO]',
  rfc: '[POR COMPLETAR / REVISIÓN LEGAL — RFC]',
  fiscalAddress: '[POR COMPLETAR / REVISIÓN LEGAL — Domicilio Fiscal en Oaxaca, México]',
  // Placeholder WhatsApp Business number (replace with production E.164 digits without '+').
  whatsappNumber: '529510000000',
  demoPath: '/diagnostico',
  linkedinUrl: 'https://www.linkedin.com/company/kadro-mx',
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
    es: '/og-cover-es.svg',
    en: '/og-cover-en.svg',
  },
} as const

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
export function buildMailtoUrl(subject: string, body: string, recipient: string = BRAND.email): string {
  const params = new URLSearchParams({ subject, body })
  // Replace '+' from URLSearchParams with '%20' for consistent email client rendering.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`
}
