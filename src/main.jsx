import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/* one self-hosted typeface for the whole site */
import '@fontsource-variable/instrument-sans/wght.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
