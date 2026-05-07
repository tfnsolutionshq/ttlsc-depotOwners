import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DepotOwnersProvider } from './context/DepotOwnersContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DepotOwnersProvider>
      <App />
    </DepotOwnersProvider>
  </StrictMode>,
)
