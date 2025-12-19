import './App.css'
import Navbar from './sections/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Subhero from './sections/Subhero.jsx'
import Offers from './sections/Offers.jsx'
import CallToAction from './sections/CallToAction.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Footer from './sections/Footer.jsx'

function App() {

  return (
    <div className='w-full h-screen bg-white'>
      <Navbar />
      <Hero />
      <Subhero />
      <Offers />
      <CallToAction />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
