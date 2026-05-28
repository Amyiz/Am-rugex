import type { ItemsGroup } from '../types/items'

export const prefixGroups: ItemsGroup[] = [
  {
    id: 'prefixes',
    title: 'Префиксы',
    options: [
      {
        id: 'move-speed',
        label: '#% повышение скорости передвижения'
      },

      {
        id: 'flat-phys',
        label: 'Добавляет от # до # физического урона'
      },

      {
        id: 'phys-percent',
        label: '#% увеличение физического урона'
      },

      {
        id: 'life',
        label: '# к максимуму здоровья'
      },

      {
        id: 'mana',
        label: '# к максимуму маны'
      }
    ]
  }
]