import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { asset } from '#lib/asset'

document.documentElement.style.setProperty(
  '--desktop-wallpaper',
  `url("${asset('/images/wallpaper.webp')}")`
);
document.documentElement.style.setProperty(
  '--mobile-wallpaper',
  `url("${asset('/images/iphone-wallpaper.svg')}")`
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
