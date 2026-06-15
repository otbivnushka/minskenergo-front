export function extractTime(iso: string): string {
  return iso.slice(11, 16)
}

export function formatTimeForInput(iso: string): string {
  return iso.slice(11, 16)
}

export function extractDate(iso: string): string {
  return iso.slice(0, 10)
}
