import './styles/global.css'
import { createApp } from './app/app'
import { setupApp } from './app/setup'

const root = document.querySelector<HTMLDivElement>('#app')

if (root) {
  root.innerHTML = createApp()

  setupApp()
}