import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { localeFromPath } from './i18n/locales'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App locale={localeFromPath(location.pathname)} />
  </StrictMode>
)

// En la web construida el HTML ya viene generado y React solo lo activa.
// En desarrollo el contenedor está vacío y React lo pinta desde cero.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
