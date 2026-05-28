import { state } from './state'
import { buildRegex } from '../regex/buildRegex'

export function setupApp(): void {
  const checkboxes = document.querySelectorAll<HTMLInputElement>(
    'input[type="checkbox"]'
  )

  const output = document.querySelector<HTMLTextAreaElement>(
    '#regex-output'
  )

  const length = document.querySelector<HTMLElement>(
    '#regex-length'
  )

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const label =
        checkbox.dataset.optionLabel || ''

      if (checkbox.checked) {
        state.selectedOptions.add(label)
      } else {
        state.selectedOptions.delete(label)
      }

      const regex = buildRegex(
        Array.from(state.selectedOptions)
      )

      if (output) {
        output.value = regex
      }

      if (length) {
        length.textContent =
          `Длина: ${regex.length} / 250`

        if (regex.length > 250) {
          length.style.color = '#ff5f5f'
        } else {
          length.style.color = '#888'
        }
      }
    })
  })
}