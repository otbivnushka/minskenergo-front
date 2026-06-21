export function extractTime(iso: string): string {
  return iso.slice(11, 16)
}

export function formatTimeForInput(iso: string): string {
  return iso.slice(11, 16)
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  const day = String(d.getUTCDate()).padStart(2, '0')
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const year = d.getUTCFullYear()
  return `${day}.${month}.${year}`
}

const weekdays = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']

export function formatDateWithDay(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y} (${weekdays[date.getUTCDay()]})`
}

export function extractDate(iso: string): string {
  return iso.slice(0, 10)
}
