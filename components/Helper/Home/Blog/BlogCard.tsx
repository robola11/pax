import Image from 'next/image';
import React from 'react'
import { BiCalendar, BiFolderOpen } from 'react-icons/bi';
import { BsArrowDownRight } from 'react-icons/bs';
import { FaFolderOpen } from 'react-icons/fa6';
import { GiFallingBoulder } from 'react-icons/gi';

type Props = {
    image:string,
    title:string,
};

const BlogCard = ({title, image} :Props)  => {
  return (
    <div className='bg-gray-100 rounded-lg overflow-hidden'>
               
                <Image 
                src={image}
                alt='img'
                width={300}
                height={206}
                className="w-full" />
                <div className='p-6'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                            <FaFolderOpen className='text-orange-700 w-6 h-6' />
                            <p className='font-semibold text-gray-800 text-sm'>Category</p>
                        </div>
                          <div className='flex items-center space-x-3'>
                            <BiCalendar className='text-orange-700 w-6 h-6' />
                            <p className='font-semibold text-gray-800 text-sm'>October 27, 2025</p>
                        </div>
                    </div>
                    <h1 className='text-lg mt-6 font-bold text-gray-900 hover:text-blue-700 transition-all duration-300 cursor-pointer'>
                        {title}</h1>

                        <button className='relative inline-block mt-8 cursor-pointer group'>
                            <span className='inline-flex items-center gap-2 text-sm font-semibold tracking-[2px] uppercase text-[#1a1a1a]'>
                                  READ MORE
                                <BsArrowDownRight className='text-xl transition-transform duration-300 group-hover:translate-x-1'/>
                              
                                </span>
                                <span className='block w-full h-px group-hover:w-0 transition-all duration-300 bg-[#514f4f] mt-2'></span></button>
                </div>
    </div>
  )
}

export default BlogCard