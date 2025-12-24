import React from 'react'
import Hero from './Components/Hero/Hero.jsx'
import Header from './Components/Header/Header.jsx'
import Service from './Components/Service/Service.jsx'
import Specialist from './Components/Specialist/Specialist.jsx'
import Mission from './Components/Mission/Mission.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Whatsapp from './Components/Whatsapp/Whatsapp.jsx'
import FloatingSocials from './Components/Floating/Floating.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Testimonials from './Components/Testimonials/Testimonials.jsx'
import Faq from './Components/Faq/Faq.jsx'
import Quality from './Components/Quality/Quality.jsx'

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Service />
      <Specialist />
      <Quality />
      <Mission />
      <Testimonials />
      <Contact />
      <Faq />
      <Whatsapp />
      <FloatingSocials />
      <Footer />
    </div>
  )
}

export default App