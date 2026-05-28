import { generateRegex } from './generator'

export function buildRegex(labels: string[]): string {
  if (!labels.length) {
    return ''
  }

  const regexParts = labels.map(generateRegex)

  return `(${regexParts.join('|')})`
}