function toCamel(s: string): string {
  return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
}

function toSnake(s: string): string {
  return s.replace(/[A-Z]/g, (c) => '_' + c.toLowerCase())
}

function mapKeysDeep<T>(obj: T, transform: (key: string) => string): T {
  if (obj === null || obj === undefined || typeof obj !== 'object') return obj
  if (Array.isArray(obj)) {
    return obj.map((item) => mapKeysDeep(item, transform)) as unknown as T
  }
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      transform(key),
      mapKeysDeep(value, transform),
    ]),
  ) as T
}

export function responseToCamel<T>(data: T): T {
  return mapKeysDeep(data, toCamel)
}

export function requestToSnake<T>(data: T): T {
  return mapKeysDeep(data, toSnake)
}
