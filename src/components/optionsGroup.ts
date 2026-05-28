import type { ItemsGroup } from '../types/items'

export function createOptionsGroup(group: ItemsGroup): string {
  return `
    <div class="options-group">

      <h2>${group.title}</h2>

      <div class="options-list">

        ${group.options
          .map(
            option => `
              <label class="option-item">

                <input
                  type="checkbox"
                  data-option-id="${option.id}"
                  data-option-label="${option.label}"
                />

                <span>${option.label}</span>

              </label>
            `
          )
          .join('')}

      </div>

    </div>
  `
}