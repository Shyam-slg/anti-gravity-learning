import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CafeProvider } from './context/CafeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CafeProvider>
      <App />
    </CafeProvider>
  </StrictMode>,
)
