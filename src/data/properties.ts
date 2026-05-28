import type { ItemsGroup } from '../types/items'

export const propertyGroups: ItemsGroup[] = [
  {
    id: 'properties',
    title: 'Характеристики',
    options: [
      {
        id: 'quality',
        label: 'Качество'
      },

      {
        id: 'sockets',
        label: 'Гнезда'
      }
    ]
  }
]