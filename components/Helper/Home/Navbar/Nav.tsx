import React from 'react'
import Logo from '../../Logo'
import { NAVLINKS } from '@/constant/constant'
import Link from 'next/link'
import { HiMiniBars3BottomRight } from 'react-icons/hi2'

type Props ={
    openNav:()=>void;
}

const Nav = ({openNav}:Props) => {
  return (
    <div className='top-0 inset-x-0 h-[12vh] relative z-10 lg:mt-8'>
        <div className='flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto'>

        {/* logo */}
        <Logo />
          {/* Nav links for large screen */}
          <div className='hidden lg:flex bg-white h-[10vh] md:pl-4 items-center space-x-10'>
            {NAVLINKS.map((link)=>(
                <Link 
                href={link.url}
                key={link.id}
                className='text-black font-semibold transition-all duration-200 hover:text-[#9f7c4e]'>
                   <p>{link.label}</p> 
                </Link>
            ))}
            {/* Button */}
            <button className='bg-[#b69974] h-full p-3 cursor-pointer text-white font-bold'>Create Account</button>
          </div>
            {/* Hamburger mobile */}
            <div onClick={openNav} className='lg:hidden'>
                <HiMiniBars3BottomRight className='w-9 h-9 text-[#dfc39f] cursor-pointer' />
            </div>
        </div>
        </div>
  )
}

export default Nav