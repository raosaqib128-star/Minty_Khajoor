import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { Header, Hero, Contact, Footer } from './Site'
import { Products, Story, Process } from './Product'
import { Market, Business, Impact, Team } from './Plan'

function App() {
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <Story />
      <Products />
      <Process />
      <Market />
      <Business />
      <Impact />
      <Team />
      <Contact />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
