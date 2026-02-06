import React from 'react'

function Section4() {
  return (
    <div>
        <p className='bg-[#061329] text-[30px] py-2.5 px-17.5 font-bold'>Services I Offer</p>
        
          <div className='flex gap-3 justify-center mb-6'>
            <img src="/img.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
            <img src="/img2.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
        </div>
        <div className='flex gap-3 justify-center mb-6'>
          <img src="/img2.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
          <img src="/img.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
        </div>
        <div className='flex gap-3 justify-center mb-6'>
          <img src="/img.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
          <img src="/img2.jpg" alt="" className='h-[400px] w-[400px] object-contain'/>
        </div>    
    </div>
  )
}
export default Section4