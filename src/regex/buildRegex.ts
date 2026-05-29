import { generateRegex } from './generator'

interface RegexGroups {
  items: string[]
  properties: string[]
  prefixes: string[]
  suffixes: string[]
}

function buildGroup(labels: string[]): string {
  if (!labels.length) {
    return ''
  }

  const regexParts = labels.map(generateRegex)

  return `(${regexParts.join('|')})`
}

export function buildRegex({
  items,
  properties,
  prefixes,
  suffixes
}: RegexGroups): string {

  if (!items.length) {
    return ''
  }

  const parts: string[] = []

  const itemGroup = buildGroup(items)

  if (itemGroup) {
    parts.push(itemGroup)
  }

  const propertyGroup = buildGroup(properties)

  if (propertyGroup) {
    parts.push(propertyGroup)
  }

  const prefixGroup = buildGroup(prefixes)

  if (prefixGroup) {
    parts.push(prefixGroup)
  }

  const suffixGroup = buildGroup(suffixes)

  if (suffixGroup) {
    parts.push(suffixGroup)
  }

  return parts.join('.*')
}