import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
    <div className='w-full h-[80vh] bg-[#1f242c] flex flex-col justify-center'>
        <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-center'>
            <div>
                <h1 data-aos="fade-up" className='text-4xl md:text-7xl font-bold text-white'>
                    Crafting Your Digital Storey With Passion
                    </h1>
        <p data-aos="fade-up" 
        data-aos-delay="150" className='ml-0 md:mt-10 mt-5 text-sm md:text-base font-semibold text-white'>
    Mé faiz elementum girarzis, nisi eros vermeio.Per aumento de cachacis, eu reclamis.Diuretics paradis
     num copo é motivis de denguis.Interessantiss 

</p>

<button data-aos="fade-up" 
        data-aos-delay="300" className='px-8 py-3 rounded-full mt-10 ml-0  text-white font-semibold cursor-pointer hover:bg-[#9f7c4e]
 transition-all duration-300 outline-2 outline-gray-300'>Discover More</button>
            </div>

            <div data-aos="fade-down" 
        data-aos-delay="450" className='absolute top-0 right-45 hidden lg:block'>
                <Image src="/images/hero.png" width={450} height={450} alt='hero image'/>

            </div>
        </div>
    </div>
  )
}

export default Hero