import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import Rooms from './components/Room'
import About from './components/About'
import Facilities from './components/Facilities'
import SpecialFeatures from './components/SpecialFeatures'
import Images from './components/Images'
import TestimonialsCarousel from './components/Review'
import Contact from './components/Contact'
import NonACRooms from './pages/NonACRooms'
import AcRooms from './pages/ACRooms'



function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Main route */}
          <Route path="/" element={
            <>
              <Home />
              <Rooms />
              <About />
              <Facilities />
              <SpecialFeatures />
              <Images />
              <TestimonialsCarousel />
              <Contact />
            </>
          } />
          
          {/* Non-AC rooms route */}
          <Route path="/nonac" element={<NonACRooms />} />
          <Route path='/ac' element={<AcRooms/>}/>
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App