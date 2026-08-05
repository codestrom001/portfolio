import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import profile from './assets/profile.jpg'


document.querySelector("link[rel='icon']").href = profile


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)