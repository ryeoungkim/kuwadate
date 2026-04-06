import Hero from './components/Hero'
import PainPoints from './components/PainPoints'
import Solution from './components/Solution'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div className="lp-container">
      <Hero />
      <PainPoints />
      <Solution />
      <Features />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  )
}

export default App
