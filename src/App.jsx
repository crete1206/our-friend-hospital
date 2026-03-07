import React, { useEffect, useState } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Founder from './Pages/Founder'
import Contact from './Pages/Contact'
import News from './Pages/News'
import Services from './Pages/Services'
import Appointment from './Pages/Appointment'
import Team from './Pages/Team'

import Careers from './Pages/Careers'
import HMO from './Pages/HMO'
import Terms from './Pages/Terms'
import FAQs from './Pages/FAQs'
import SiteMap from './Pages/SiteMap'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Preloader from './Components/Preloader'


const App = () => {
const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500)

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return (
    <Preloader />
  );
} 




  return (
    <BrowserRouter>
    <Header />
    <Routes>
    <Route path='/' element ={<Home />} />
    <Route path='/about' element ={<About />} />
    <Route path='/contact' element ={<Contact />} />
    <Route path='/news' element ={<News />} />
    <Route path='/services' element ={<Services />} />
    <Route path='/appointment' element ={<Appointment />} />  
    <Route path='/team' element ={<Team />} />
    <Route path='/founder' element ={<Founder />} />
    <Route path='/careers' element ={<Careers />} />
    <Route path='/hmo' element ={<HMO />} />
    <Route path='/terms' element ={<Terms />} />
    <Route path='/faqs' element ={<FAQs />} />
    <Route path='/sitemap' element ={<SiteMap />} />

    
    </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
