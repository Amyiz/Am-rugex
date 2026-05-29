import type { ItemsGroup } from '../types/items'

interface GroupProps {
  group: ItemsGroup
  category: 'items' | 'properties' | 'prefixes' | 'suffixes'
}

export function createOptionsGroup({
  group,
  category
}: GroupProps): string {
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
                  data-category="${category}"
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