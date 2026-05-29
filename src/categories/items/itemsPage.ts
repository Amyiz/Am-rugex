import { itemGroups } from '../../data/items'
import { rarityGroups } from '../../data/rarity'
import { attributeGroups } from '../../data/attributes'
import { propertyGroups } from '../../data/properties'
import { prefixGroups } from '../../data/prefixes'
import { suffixGroups } from '../../data/suffixes'

import { createOptionsGroup } from '../../components/optionsGroup'

export function createItemsPage(): string {
  return `
    <section class="items-page">

      <div class="regex-panel">

        <div class="regex-header">

          <span>Regex</span>

          <span id="regex-length">
            0 / 250
          </span>

        </div>

        <textarea
          id="regex-output"
          readonly
        ></textarea>

      </div>

      <div class="items-grid">

        <div class="items-column">

          <div class="column-title">
            Предметы
          </div>

          ${itemGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'items'
  })
).join('')}

        </div>

        <div class="items-column">

          <div class="column-title">
            Свойства
          </div>

          <div class="options-group">

            <h2>Уровень предмета</h2>

            <div class="range-inputs">

              <input
                type="number"
                placeholder="min"
                min="0"
                max="100"
              />

              <input
                type="number"
                placeholder="max"
                min="0"
                max="100"
              />

            </div>

          </div>

          <div class="options-group">

            <h2>Уровень персонажа</h2>

            <div class="range-inputs">

              <input
                type="number"
                placeholder="min"
                min="0"
                max="100"
              />

              <input
                type="number"
                placeholder="max"
                min="0"
                max="100"
              />

            </div>

          </div>

          ${rarityGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'properties'
  })
).join('')}

          ${attributeGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'properties'
  })
).join('')}

          ${propertyGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'properties'
  })
).join('')}

        </div>

        <div class="items-column">

          <div class="column-title">
            Префиксы
          </div>

          ${prefixGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'prefixes'
  })
)
            .join('')}

        </div>

        <div class="items-column">

          <div class="column-title">
            Суффиксы
          </div>

          ${suffixGroups.map(group =>
  createOptionsGroup({
    group,
    category: 'suffixes'
  })
)
            .join('')}

        </div>

      </div>

    </section>
  `
}