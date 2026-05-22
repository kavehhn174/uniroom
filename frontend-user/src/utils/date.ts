export function formatAvailability(dateIso: string, locale = 'en-GB'): string {
  const date = new Date(dateIso)
  if (Number.isNaN(date.getTime())) return dateIso
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function formatDate(dateIso: string, locale = 'en-GB'): string {
  return formatAvailability(dateIso, locale)
}

export function daysUntil(isoDate: string): number {
  const target = new Date(isoDate).getTime()
  const now = Date.now()
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24))
}
