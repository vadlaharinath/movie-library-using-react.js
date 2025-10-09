import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router } from 'react-router-dom'
import NameContext, { NameProvider } from './Components/ContextApi/ContextApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <NameProvider>
    <Router>
    <App />
    </Router>
    </NameProvider>

  </StrictMode>,
)
