import type { ItemsGroup } from '../types/items'

export const attributeGroups: ItemsGroup[] = [
  {
    id: 'attributes',
    title: 'Атрибуты',
    options: [
      {
        id: 'strength',
        label: 'Сила'
      },

      {
        id: 'dexterity',
        label: 'Ловкость'
      },

      {
        id: 'intelligence',
        label: 'Интеллект'
      }
    ]
  }
]