import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AnnouncementBar from './AnnouncementBar'
import StickyCartBar from './StickyCartBar'
import BrandingHeader from './BrandingHeader'
import ProductHighlights from './ProductHighlights'
import FAQAccordion from './FAQAccordion'
import ProductList from './ProductList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div className="fade-in-section"><AnnouncementBar /></div>
      <div className="fade-in-section"><BrandingHeader /></div>
      <div className="fade-in-section"><ProductList /></div>
      <div className="fade-in-section"><ProductHighlights /></div>
      <div className="fade-in-section"><FAQAccordion /></div>
      <div className="fade-in-section"><StickyCartBar /></div>
    </div>
  )
}

export default App
