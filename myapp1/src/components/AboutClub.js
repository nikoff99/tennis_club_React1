import React from 'react'
import Image1 from "./training.png"
import Image2 from "./community.png"
import Image3 from "./trophies.png"
import "./AboutClub.css"

export default function AboutClub() {
  return (
    <section className='info_containers'>
      <div className='training_container'>
          <img src={Image1}></img>
          <h2>Training</h2>
          <h4>Improve your technique with professional coaches.</h4>
      </div>

      <div className='community_container'>
          <img src={Image2}></img>
          <h2>Community</h2>
          <h4>Meet other tennis lovers and play together.</h4>
      </div>

      <div className='tournaments_container'>
          <img src={Image3}></img>
          <h2>Tournaments</h2>
          <h4>Join club tournaments and challenge yourself.</h4>
      </div>
    </section>
  )
}
