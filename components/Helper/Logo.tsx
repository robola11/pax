import React from 'react'
import { BiSolidBusiness } from 'react-icons/bi'
import { VscLaw } from 'react-icons/vsc'

const Logo = () => {
  return (
   <div className='flex items-center space-x-2'>
               <div className='w-10 h-10 rounded-full flex items-center justify-center flex-col bg-[#c0b9b9]'>
                   <VscLaw className='w-6 h-6 text-black' />
               </div>
               <h1 className='text-xl hidden sm:block md:text-2xl font-bold text-[#d5b68c]'>Pax Legal</h1>
           </div>
  )
}

export default Logo