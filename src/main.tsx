import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { LojaProvider } from './contexts/LojaContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <LojaProvider>
          <App />
        </LojaProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
