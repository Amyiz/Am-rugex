import { state } from './state'

import { buildRegex } from '../regex/buildRegex'

type Category =
  | 'items'
  | 'properties'
  | 'prefixes'
  | 'suffixes'

export function setupApp(): void {
  const checkboxes =
    document.querySelectorAll<HTMLInputElement>(
      'input[type="checkbox"]'
    )

  const output =
    document.querySelector<HTMLTextAreaElement>(
      '#regex-output'
    )

  const length =
    document.querySelector<HTMLElement>(
      '#regex-length'
    )

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {

      const label =
        checkbox.dataset.optionLabel || ''

      const category =
        checkbox.dataset.category as Category

      if (!category) {
        return
      }

      if (checkbox.checked) {
        state[category].add(label)
      } else {
        state[category].delete(label)
      }

      const regex = buildRegex({
        items: Array.from(state.items),

        properties: Array.from(state.properties),

        prefixes: Array.from(state.prefixes),

        suffixes: Array.from(state.suffixes)
      })

      if (output) {
        output.value = regex
      }

      if (length) {
        length.textContent =
          `${regex.length} / 250`

        length.style.color =
          regex.length > 250
            ? '#ff5f5f'
            : '#888'
      }
    })
  })
}