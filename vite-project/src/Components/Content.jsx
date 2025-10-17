import React from 'react'
import fuji from "../assets/MountFuji.jpg"
import locate from "../assets/location.svg"

function Content(props) {

  console.log(props)
  return (
    <div className="main">
     <div className="box">
      <img src={props.img} alt="" height={150} width={150} />
      <div className="cont">
        <div className='min'>
          <img src={props.locate} alt="" height={20} />&nbsp;<p>{props.country}</p>
          
         
          <a href={props.href}>View on Google Maps</a>
        </div>

        <h4>{props.city}</h4>
        <h6>{props.date}</h6>
        <p className='text'>{props.text}</p>

      </div>
    </div>
    </div>
    
    
  )
}

export default Content