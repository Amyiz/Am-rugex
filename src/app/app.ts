import { createSidebar } from '../components/sidebar'
import { createItemsPage } from '../categories/items/itemsPage'

export function createApp(): string {
  return `
    <div class="layout">
      ${createSidebar()}

      <main class="content">
        ${createItemsPage()}
      </main>
    </div>
  `
}