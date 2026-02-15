import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import MyFavoriteThings from './FavouriteItems.jsx'
// import ContactCard from './ContactCard.jsx'
import SoundPads from './SoundPads.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SoundPads darkMode={false}/>
  </StrictMode>,
)
