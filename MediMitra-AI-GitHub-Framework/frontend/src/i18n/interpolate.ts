// Values stay unchanged. Resource tests enforce matching placeholder names.
export function interpolate(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    if (!(key in values)) throw new Error('Missing translation value')
    return values[key]
  })
}
