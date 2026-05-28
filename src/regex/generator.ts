import { abbreviationMap } from './abbreviations'

export function generateRegex(label: string): string {
  let text = label.toLowerCase()

  text = text.replace(/[#%+]/g, '')
  text = text.replace(/[()]/g, '')
  text = text.replace(/\s+/g, ' ')

  const words = text.split(' ')

  const result: string[] = []

  for (const word of words) {
    const clean = word.trim()

    if (!clean) continue

    if (abbreviationMap[clean] !== undefined) {
      const replacement = abbreviationMap[clean]

      if (replacement) {
        result.push(replacement)
      }

      continue
    }

    if (clean.length <= 4) {
      result.push(clean)
      continue
    }

    result.push(clean.slice(0, 4))
  }

  return result.join('.*')
}