import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { registrarHerramientas } from './lib/webmcp'

registrarHerramientas()

const raiz = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)

// Las páginas ya llegan escritas en el HTML (scripts/generar.mjs). El informe del paciente, no.
if (raiz.firstElementChild) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
