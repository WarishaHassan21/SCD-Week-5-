import React from 'react'

function Section3({icon, title, description, subtitle }) {
 return (
    <div className="bg-white text-black p-5 text-center rounded-2xl mb-auto sm:h-auto">
      <h2> {icon} </h2>
      <h1>{title}</h1>
      <p>{description}</p>
      <h4>{subtitle}</h4>
    </div>


 )
}

export default Section3