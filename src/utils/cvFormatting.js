const MONTHS = {
  '01': 'Jan',
  '02': 'Feb',
  '03': 'Mar',
  '04': 'Apr',
  '05': 'May',
  '06': 'Jun',
  '07': 'Jul',
  '08': 'Aug',
  '09': 'Sep',
  '10': 'Oct',
  '11': 'Nov',
  '12': 'Dec',
}

function formatMonth(value) {
  if (!value) return ''

  const [year, month] = value.split('-')
  const monthName = MONTHS[month]

  if (!monthName || !year) return value
  return `${monthName} ${year}`
}

export function formatDateRange(from, to, openEnded = false) {
  const start = formatMonth(from)
  const end = formatMonth(to) || (openEnded && start ? 'Present' : '')

  if (start && end) return `${start} – ${end}`
  if (start) return start
  if (end) return end
  return ''
}