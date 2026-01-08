import './App.css'
import Home from './pages/Home/home.jsx'
import About from './pages/About/about.jsx'
import Service from './pages/Service/service.jsx'
import Contact from './pages/Contact/contact.jsx'

import Navbar from './component/navbar/navbar.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
