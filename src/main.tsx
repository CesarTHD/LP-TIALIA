import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/kaushan-script/latin.css'
import '@fontsource-variable/asap/wdth.css'
import './styles/index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
