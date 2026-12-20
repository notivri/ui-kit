export function cx(...values) {
  const result = []
  for (const value of values) {
    if (!value) continue
    if (typeof value === 'string') {
      result.push(value)
      continue
    }
    if (Array.isArray(value)) {
      const inner = cx(...value)
      if (inner) result.push(inner)
      continue
    }
    if (typeof value === 'object') {
      for (const [key, enabled] of Object.entries(value)) {
        if (enabled) result.push(key)
      }
    }
  }
  return result.join(' ')
}
