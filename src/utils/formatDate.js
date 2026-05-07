/**
 * Format ISO date string or Date to human-readable string.
 * @param {string|Date} dateInput - ISO date string (YYYY-MM-DD or full ISO) or Date
 * @returns {string} e.g. "Jan 15, 2024" or "15 Jan 2024"
 */
export function formatDate(dateInput) {
  if (!dateInput) return '—'
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(d.getTime())) return dateInput
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/**
 * Format ISO datetime to readable date and time.
 */
export function formatDateTime(dateInput) {
  if (!dateInput) return '—'
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  if (Number.isNaN(d.getTime())) return dateInput
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
