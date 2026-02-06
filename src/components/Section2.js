import React from 'react'
import { FaSquareFacebook } from "react-icons/fa6"
import { FaYoutube } from "react-icons/fa6"
import { FaLinkedin } from "react-icons/fa6"

function Section2() {
  return (
    <div className='m-auto  flex flex-col items-center justify-center'>
        <h1 className='text-blue-300 font-bold text-[200%] py-1.25'>John Wick</h1>
        <h2 className='py-2.5'> Actor and Artist</h2>
        <h3> John Wick is a 2014 American neo-noir action thriller film directed by Chad</h3>
        <h4>Stahelski (in his directional debut) from a screenplay by Derek Kolstad</h4>
        <div className='flex justify-between w-[350] py-3.5'>
          <FaSquareFacebook />
          <FaYoutube />
          <FaLinkedin />
        </div>
        <div className="w-48 h-48 rounded-full overflow-hidden mx-auto mt-10">
          <img src="/img1.webp" alt="Profile picture" className="w-full h-full object-cover"/>
        </div>
      </div>
  )
}

export default Section2