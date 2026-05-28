import type { ItemsGroup } from '../types/items'

export const suffixGroups: ItemsGroup[] = [
  {
    id: 'suffixes',
    title: 'Суффиксы',
    options: [
      {
        id: 'attack-speed',
        label: '#% повышение скорости атаки'
      },

      {
        id: 'cast-speed',
        label: '#% повышение скорости сотворения чар'
      },

      {
        id: 'gem-level',
        label: '# к уровню всех камней умений'
      },

      {
        id: 'intelligence',
        label: '# к интеллекту'
      },

      {
        id: 'strength',
        label: '# к силе'
      },

      {
        id: 'dexterity',
        label: '# к ловкости'
      },

      {
        id: 'fire-res',
        label: '#% к сопротивлению огню'
      },

      {
        id: 'cold-res',
        label: '#% к сопротивлению холоду'
      },

      {
        id: 'lightning-res',
        label: '#% к сопротивлению молнии'
      },

      {
        id: 'chaos-res',
        label: '#% к сопротивлению хаосу'
      },

      {
        id: 'rarity',
        label: '#% повышение редкости найденных предметов'
      }
    ]
  }
]