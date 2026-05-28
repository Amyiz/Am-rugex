import type { ItemsGroup } from '../types/items'

export const rarityGroups: ItemsGroup[] = [
  {
    id: 'rarity',
    title: 'Редкость',
    options: [
      {
        id: 'normal',
        label: 'Обычный'
      },

      {
        id: 'magic',
        label: 'Волшебный'
      },

      {
        id: 'rare',
        label: 'Редкий'
      }
    ]
  }
]