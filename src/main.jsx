import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Theme initialization (before render to prevent flash)
const savedTheme = localStorage.getItem('theme') || 'dark'
if (savedTheme === 'light') {
  document.body.classList.add('light')
} else {
  document.body.classList.remove('light')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)