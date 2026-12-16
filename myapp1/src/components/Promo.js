import React from 'react'
import Image from "./tennis_background.png"
import "./Promo.css"

export default function Promo() {
  return (
    <section className='promo'>
      <div className='promo_section'>
        <h1 style={{width : "300px",fontSize : "48px"}}>Welcome To Tennis Club</h1>
        <h3 style={{width : "500px",fontSize : "24px",marginTop : "-10px"}}>Play,Train and Improve your tennis skills with our friendly community.</h3>
        <button id='join_club_btn'>Join The Club</button>
      </div>
    </section>
  )
}
