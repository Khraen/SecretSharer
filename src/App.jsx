import { useState } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './Navbar';
import Home from './pages/Home';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Create from './pages/Create';
import Decrypt from './pages/Decrypt';
import UnlockTextSecret from './pages/UnlockTextSecret';


function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        
        <Route path="/about" element={<About />} />

        <Route path="/how-it-works" element={<HowItWorks />} />

        <Route path="/create" element={<Create />} />

        <Route path="/decrypt" element={<Decrypt />} />

        <Route path="/unlocktextsecret" element={<UnlockTextSecret />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App
