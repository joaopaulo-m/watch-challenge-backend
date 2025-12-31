export function isUUID(value: unknown): value is string {
  if (typeof value !== 'string') return false

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

  return uuidRegex.test(value)
}

export const EXAMPLE_UUID = '00000000-0000-4000-8000-000000000000'
