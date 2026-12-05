import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/* self-hosted type: Newsreader (display, with optical sizes) + Instrument Sans (text) */
import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import '@fontsource-variable/instrument-sans/wght.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
