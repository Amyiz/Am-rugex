import type { ItemsGroup } from '../types/items'

export const itemGroups: ItemsGroup[] = [
  {
    id: 'jewelry',
    title: 'Бижутерия',
    options: [
      { id: 'amulet', label: 'Амулеты' },
      { id: 'ring', label: 'Кольца' },
      { id: 'belt', label: 'Пояса' }
    ]
  },

  {
    id: 'one-hand',
    title: 'Одноручное оружие',
    options: [
      { id: 'wand', label: 'Жезлы' },
      { id: 'mace1', label: 'Одноручные булавы' },
      { id: 'scepter', label: 'Скипетры' },
      { id: 'spear', label: 'Копья' }
    ]
  },

  {
    id: 'two-hand',
    title: 'Двуручное оружие',
    options: [
      { id: 'bow', label: 'Луки' },
      { id: 'staff', label: 'Посохи' },
      { id: 'mace2', label: 'Двуручные булавы' },
      { id: 'warstaff', label: 'Боевые посохи' },
      { id: 'crossbow', label: 'Самострелы' },
      { id: 'talisman', label: 'Талисманы' }
    ]
  },

  {
    id: 'offhand',
    title: 'Для левой руки',
    options: [
      { id: 'quiver', label: 'Колчаны' },
      { id: 'shield', label: 'Щиты' },
      { id: 'buckler', label: 'Баклеры' },
      { id: 'focus', label: 'Фокусы' }
    ]
  },

  {
    id: 'armor',
    title: 'Броня',
    options: [
      { id: 'gloves', label: 'Перчатки' },
      { id: 'boots', label: 'Обувь' },
      { id: 'body', label: 'Нательные доспехи' },
      { id: 'helmet', label: 'Шлемы' }
    ]
  }
]