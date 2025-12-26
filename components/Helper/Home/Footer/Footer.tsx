import React from 'react'
import Logo from '../../Logo'
import { FaFacebook, FaPaperPlane } from 'react-icons/fa'
import { BsTwitterX, BsYoutube } from 'react-icons/bs'
import { MdEmail, MdKeyboardDoubleArrowRight } from 'react-icons/md'
import { BiPhone } from 'react-icons/bi'
import Image from 'next/image'
import { SlCalender } from 'react-icons/sl'

const Footer = () => {
    return (
        <div className='pt-16 pb-16'>

            <div className='w-[80%] mx-auto  items-start grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10'>
                <div>
                    <Logo />
                    <p className='mt-6 text-sm text-gray-300 leading-6 font-semibold'>
                        Per aumento de cachacis, Interessantiss quisso pudia
                    </p>
                    <div className='flex items-center space-x-4 mt-4'>
                        <div className='w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center flex-col cursor-pointer hover:bg-blue-500 transition-all duration-300'>
                            <FaFacebook className='w-6 h-6 text-white' />
                        </div>
                        <div className='w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center flex-col cursor-pointer hover:bg-blue-500 transition-all duration-300'>
                            <BsYoutube className='w-6 h-6 text-white' />
                        </div>
                        <div className='w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center flex-col cursor-pointer hover:bg-blue-500 transition-all duration-300'>
                            <BsTwitterX className='w-6 h-6 text-white' />
                        </div>

                    </div>
                </div>
                <div className='lg:mx-auto '>
                    <h1 className='text-lg font-bold text-white'>Address</h1>
                    <div className='mt-8'>
                        <div className='flex  items-center space-x-5'>
                            <FaPaperPlane className='w-5 h-5 text-white' />
                            <p className='font-medium text-sm text-white'>
                                Ogodogun Junction
                            </p>
                        </div>
                        <div className='flex mt-5 mb-5 items-center space-x-5'>
                            <BiPhone className='w-5 h-5 text-white' />
                            <p className='font-medium text-sm text-white'>
                                +234 706 313 5199
                            </p>
                        </div>
                        <div className='flex items-center space-x-5'>
                            <MdEmail className='w-5 h-5 text-white' />
                            <p className='font-medium text-sm text-white'>
                                pax@gmail.com
                            </p>
                        </div>
                    </div>
                </div>
                <div className='lg:mx-auto'>
                    <h1 className='text-lg font-bold text-white'>More Services</h1>
                    <div className='mt-8'>
                        <div className='items-center flex mt-2'>
                            <MdKeyboardDoubleArrowRight className='w-7 h-7 text-white' />
                            <p className='text-sm text-white font-medium'>UI Design</p>
                        </div>
                        <div className='items-center flex mt-2'>
                            <MdKeyboardDoubleArrowRight className='w-7 h-7 text-white' />
                            <p className='text-sm text-white font-medium'>UX Design</p>
                        </div>
                        <div className='items-center flex mt-2'>
                            <MdKeyboardDoubleArrowRight className='w-7 h-7 text-white' />
                            <p className='text-sm text-white font-medium'>Web Application</p>
                        </div>
                        <div className='items-center flex mt-2'>
                            <MdKeyboardDoubleArrowRight className='w-7 h-7 text-white' />
                            <p className='text-sm text-white font-medium'>Digital marketting</p>
                        </div>
                        <div className='items-center flex mt-2'>
                            <MdKeyboardDoubleArrowRight className='w-7 h-7 text-white' />
                            <p className='text-sm text-white font-medium'>Video Editting</p>
                        </div>
                    </div>
                </div>
                <div className='mx-auto'>
                    <h1 className='text-white text-lg font-bold'>News Letter</h1>
                    <div className='mt-8'>
                        <p className='font-medium text-sm text-white'>
                            Per aumento de pudia cachacis, Interessantiss quisso pudia
                        </p>
                        <div className='mt-5 flex items-center space-x-4'>
                            <Image
                            src="/images/f.jpg"
                            alt='img'
                            height={25}
                            width={80} />
                            <div className='flex-1'>
                                <div className='flex items-center'>
                                    <SlCalender className='text-amber-300 w-6 h-6 mr-2'/>
                                    <p className='text-white font-medium text-xs'>
                                        25 Oct. 2025
                                    </p>

                                </div>
                                <p className='mt-2 text-white font-medium text-sm'>
                                    The standard chunk of Lorem Ipsum chunk
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className='border-t-2 w-[80%] mx-auto border-gray-700 mt-8'>
                <p className='mt-8 text-gray-300 '>
                    Pax Legal Consult
                </p>
            </div>
        </div>
    )
}

export default Footer