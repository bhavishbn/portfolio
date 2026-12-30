import React from 'react'
import { createRoot } from 'react-dom/client'
import PortfolioSections from './portfolio-sections'
import PlayfulHero from './playful-hero'

import './fonts.css'
import './site.css'
import './portfolio.css'
import './playful.css'

function App() {
  React.useEffect(() => {
    const script = document.createElement('script')
    script.src = '/contact.js?v=4'
    script.defer = true
    document.body.appendChild(script)
    return () => script.remove()
  }, [])

  return <>
    <PlayfulHero />
    <PortfolioSections />
  </>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
