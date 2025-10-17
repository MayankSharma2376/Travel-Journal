import React from 'react'
import "../App.css"
import globe from "../assets/Globe.png"

function Header() {
  return (
   <div className='head'>
     <img src={globe} alt="Image" height={50} />
     <p>my travel journal.</p>
   </div>
  )
}

export default Header