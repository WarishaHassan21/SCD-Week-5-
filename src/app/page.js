import Section1 from '@/components/Section1'
import Section2 from '@/components/Section2'
import MyCard from '@/components/MyCard'
import Section3 from '@/components/Section3'
import Section4 from '@/components/Section4'

import { TbSettingsSearch } from "react-icons/tb"
import { FaBriefcaseMedical } from "react-icons/fa"
import { FaPencilRuler } from "react-icons/fa"

import React from 'react'

function page() {
  return (
    <div className='bg-[#061329] text-white h-screen font-[Times_New_Roman]'>
      <Section1/>
      <Section2/>
      <div className="bg-[#061329] gap-10 grid grid-cols-3  py-15 px-6 rounded-2xl">

        <MyCard
          icon={<FaPencilRuler size={32} className='m-auto'/>}
          title={"Dummy Text"}
          description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
          subtitle={"Dummy Text"}

        />

        <MyCard
          icon={<FaBriefcaseMedical size={32} className='m-auto'/>}
          title={"Dummy Text"}
          description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
          subtitle={"Dummy Text"}

        />

        <MyCard
          icon={<TbSettingsSearch size={32} className='gap-1 m-auto'/>}
          title={"Dummy Text"}
          description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
          subtitle={"Dummy Text"}

        />
      </div>
      
      <Section3/>
      <div className='bg-[#061329]'> <Section4/></div>
      
    </div>
    
  )
}

export default page