export const INTRAMURALS_START_DATE = '2026-02-16'

/**
 * Converts a day index (0-5 for Mon-Sat) to a Unix timestamp (seconds)
 * for the intramurals week starting Feb 16, 2026.
 */
export const getIntramuralTimestamp = (dayIndex: number): number => {
  const date = new Date(`${INTRAMURALS_START_DATE}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + dayIndex)
  return Math.floor(date.getTime() / 1000)
}
