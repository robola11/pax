import Image from 'next/image'
import React from 'react'
import AboutProgress from './AboutProgress'

const About = () => {
  return (
    <div id='about' className='pt-16 pb-16 bg-white'>
        <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4'>
            <div data-aos="zoom-in"
            data-aos-anchor-placement="top-center" className='relative flex justify-center items-center'>
                <Image src="/images/a3.png" alt='about image' width={500} height={500} 
                className='animate-spin [animation-duration:20s]'/>

                  <Image src="/images/a4.png" alt='about image' width={350} height={350} 
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                 rounded-lg md-ml-4 w-50 h-50 md:w-87.5 md:h-87.5' />
            </div>
            <div>
                <h1 data-aos="fade-up"
            data-aos-anchor-placement="top-center" data-aos-delay="150" className='text-blue-700 yext-lg  font-medium tracking-widest'>About Us</h1>
                <h1 data-aos="fade-up"
            data-aos-anchor-placement="top-center" data-aos-delay="300"className='text-3xl md:text-5xl font-bold mt-4'>Innovative Solutions For Digital Success</h1>
                <p data-aos="fade-up"
            data-aos-anchor-placement="top-center" data-aos-delay="450" className='ml-0 md:ml-12 md:mt-10 mt-5 text-black text-sm md:text-base font-semibold'>
                     Mé faiz elementum girarzis, nisi eros vermeio.Per aumento de cachacis, eu reclamis.Diuretics paradis
     num copo é motivis de denguis.Interessantiss 
     </p>
     <AboutProgress />
            </div>
        </div>
    </div>
  )
}

export default About