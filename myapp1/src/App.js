import React from 'react'
import "./App.css"
import Navbar from './components/Navbar';
import Promo from './components/Promo';
import AboutClub from './components/AboutClub';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className='app'>
      <Navbar></Navbar>
      <Promo></Promo>
      <AboutClub></AboutClub>
      <div style={{marginTop : "auto"}}>
          <Footer></Footer>
      </div>
    </div>
  )
}