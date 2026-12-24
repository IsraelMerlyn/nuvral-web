import { BRAND } from '~/config/brand'

export interface BusinessDayOption {
  readonly isoDate: string
  readonly weekdayShort: string
  readonly dayNumber: string
  readonly monthShort: string
  readonly fullLabel: string
}

/**
 * Generates the next N business days (Mon-Fri) anchored to Mexico City / Oaxaca time (CST).
 * Starts from the next calendar day so all displayed time slots (10:00 AM - 06:00 PM CST)
 * remain strictly in the future.
 */
export function useBusinessDays(count: number = 3) {
  const { locale } = useI18n()

  const businessDays = computed<BusinessDayOption[]>(() => {
    const intlLocale = locale.value === 'en' ? 'en-US' : 'es-MX'
    const tz = BRAND.location.timezone

    const isoFormatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    const weekdayShortFmt = new Intl.DateTimeFormat(intlLocale, {
      timeZone: tz,
      weekday: 'short',
    })
    const weekdayCheckFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
    })
    const dayFmt = new Intl.DateTimeFormat(intlLocale, {
      timeZone: tz,
      day: '2-digit',
    })
    const monthShortFmt = new Intl.DateTimeFormat(intlLocale, {
      timeZone: tz,
      month: 'short',
    })
    const fullLabelFmt = new Intl.DateTimeFormat(intlLocale, {
      timeZone: tz,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })

    // Use noon UTC to avoid DST boundary drift when iterating calendar days.
    const todayParts = isoFormatter.format(new Date()).split('-').map(Number)
    const cursor = new Date(
      Date.UTC(todayParts[0] ?? 2026, (todayParts[1] ?? 1) - 1, todayParts[2] ?? 1, 12, 0, 0),
    )

    const results: BusinessDayOption[] = []
    let safety = 0

    while (results.length < count && safety < 21) {
      cursor.setUTCDate(cursor.getUTCDate() + 1)
      safety += 1

      const enWeekday = weekdayCheckFmt.format(cursor)
      if (enWeekday === 'Sat' || enWeekday === 'Sun') continue

      results.push({
        isoDate: isoFormatter.format(cursor),
        weekdayShort: weekdayShortFmt.format(cursor).replace('.', ''),
        dayNumber: dayFmt.format(cursor),
        monthShort: monthShortFmt.format(cursor).replace('.', ''),
        fullLabel: fullLabelFmt.format(cursor),
      })
    }

    return results
  })

  return {
    businessDays,
    timezoneLabel: BRAND.location.timezoneLabel,
  }
}
