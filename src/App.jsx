import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Benefits from './components/Benefits'
import Features from './components/Features'
import Inquiry from './components/Inquiry'
import Map from './components/Map'        
import Footer from './components/Footer'

const App = () => {
  return (
    <header>
      <Header />
      <Hero/>
      <About/>
      <Benefits/>
      <Features/>
      <Inquiry/>
      <Map/>
      <Footer/>
    </header>
  )
}

export default App