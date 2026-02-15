import React from 'react'; 
import Navbar from './Components/Navbar/Navbar';

import Home from './Pages/Home';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Signup from './Pages/Signup';


import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Login from './Components/Login/Login'; 
// import './App.css';

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

      </Routes>

    </BrowserRouter>
  );

}

export default App;

