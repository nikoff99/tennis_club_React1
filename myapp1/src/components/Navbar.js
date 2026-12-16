import React from 'react'
import image from "./tennis_ball.png";
import "./Navbar.css"

export default function Navbar() {
  return (
    <section  className='navbar'>
      <div className='TennisClub'>
        <img width={"55px"} height={"55px"} src= {image}></img>
        <h1>Tennis Club</h1>
      </div>
      <ul className='Offers'>
        <li>Home</li>
        <li>About</li>
        <li>Programs</li>
        <li>Contact</li>
      </ul>
    </section>
  )
}
