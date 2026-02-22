import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Benefits from './components/Benefits'
import Features from './components/Features'

const App = () => {
  return (
    <header>
      <Header />
      <Hero/>
      <About/>
      <Benefits/>
      <Features/>
    </header>
  )
}

export default App