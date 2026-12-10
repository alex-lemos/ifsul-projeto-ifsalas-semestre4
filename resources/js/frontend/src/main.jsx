import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import { AuthProvider } from './contexts/Auth/index.js'
import { DadosProvider } from "./contexts/Dados/index.js";

import App from './App.jsx'

import './main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DadosProvider>
          <App />
        </DadosProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
