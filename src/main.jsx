import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Weather from './weather.jsx'
import Header from './header.jsx'
import Footer from './Footer.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Weather/>
    <Footer/>

    
    
  </StrictMode>
)
