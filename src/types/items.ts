export interface ItemsOption {
  id: string
  label: string
}

export interface ItemsGroup {
  id: string
  title: string
  options: ItemsOption[]
}