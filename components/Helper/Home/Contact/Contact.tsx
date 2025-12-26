import React from 'react'
import { BiArrowToRight, BiPhone } from 'react-icons/bi'
import { FaAddressBook } from 'react-icons/fa'
import { MdMarkEmailRead } from 'react-icons/md'

const Contact = () => {
  return (
    <div id='contact' className='pt-16 pb-16 bg-gray-200'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 w-[90%] lg:w-[80%] items-center mx-auto mt-16'>
            <div data-aos="zoom-in"
            data-aos-anchor-placement="top-center" data-aos-delay="0" className='lg:col-span-2 bg-gray-900 rounded-xl p-6'>
                <input type="text"
                 placeholder='Name*'
                className='border-2 mt-6 border-gray-600 w-full px-6 py-3 rounded-2xl mb-6 placeholder:text-gray-500 text-white' />

                        <input type="email"
                 placeholder='Email*'
                className='border-2 border-gray-600 w-full px-6 py-3 rounded-2xl mb-6 placeholder:text-gray-500 text-white' />

            <input type="text"
                 placeholder='Subject*'
                className='border-2 border-gray-600 w-full px-6 py-3 rounded-2xl mb-6 placeholder:text-gray-500 text-white' />
                        <textarea
                        rows={5}
                 placeholder='Comments*'
                className='border-2 border-gray-600 w-full px-6 py-3 rounded-3xl mb-6 placeholder:text-gray-500 text-white' />
        <button className='w-full px-6 py-3 uppercase cursor-pointer rounded-2xl text-white bg-[#b69975]'>SUBMIT</button>
            </div>
            <div data-aos="zoom-out"
            data-aos-anchor-placement="top-center" data-aos-delay="0" className='lg:col-span-1'>
                <div className='p-6 mt-4 mb-4 bg-blue-800 flex items-center space-x-4'>
                    <div className='w-15 h-15 rounded-full flex items-center justify-center flex-col bg-[#d8ff3d]'>
                        <BiPhone className='text-blue-800' />
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold'>Call Now</h1>
                         <h1 className='text-[20px] text-white font-semibold'>+234 706 313 5199</h1>
                    </div>
                </div>
                     <div className='p-6 mt-4 mb-4 bg-blue-800 flex items-center space-x-4'>
                    <div className='w-15 h-15 rounded-full flex items-center justify-center flex-col bg-[#d8ff3d]'>
                        <MdMarkEmailRead className='text-blue-800' />
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold'>Email</h1>
                         <h1 className='text-[20px] text-white font-semibold'>pax@gmail.com</h1>
                    </div>
                </div>
                     <div className='p-6 mt-4 mb-4 bg-blue-800 flex items-center space-x-4'>
                    <div className='w-15 h-15 rounded-full flex items-center justify-center flex-col bg-[#d8ff3d]'>
                        <FaAddressBook className='text-blue-800' />
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold'>Address</h1>
                         <h1 className='text-[20px] text-white font-semibold'>Ogodogun Junction</h1>
                    </div>
                </div>
            </div>
            </div></div>
  )
}

export default Contact