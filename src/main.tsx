import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/app/App'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import '@fontsource-variable/noto-sans'
import '@/styles/index.css'
import '@/templates/design.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)
