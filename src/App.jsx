import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import About from './sections/About.jsx';
// import Home from './pages/Home.jsx'; // assuming your page with sections is here

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <About/>
      {/* <Routes></Routes> */}
    </BrowserRouter>
  );
}

export default App;
