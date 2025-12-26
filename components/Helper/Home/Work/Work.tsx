import React from 'react'
import WorkCard from './WorkCard'

const Work = () => {
  return (
    <div id='work' className='pt-24 pb-24 bg-white'>
        <h1 data-aos="fade-up"
            data-aos-anchor-placement="top-center" data-aos-delay="50" className='text-lg text-center font-medium tracking-widest text-[#b69974]'>
            Work Process
        </h1>
        <h1 data-aos="fade-up"
            data-aos-anchor-placement="top-center" data-aos-delay="100" className='text-3xl md:text-5xl mt-4 font-bold text-center'>
            Transforming lives into <br /> digital reality</h1>
            <div className='w-[80%] mt-20 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-14'> 
                <WorkCard number="01" title="Creative Writing" isExtraClass />
                  <WorkCard number="02" title="Business Writing"  />
                    <WorkCard number="03" title="Creative Writing" isExtraClass />
                      <WorkCard number="04" title="Mobile Writing" />
                

                

                </div>
           

    </div>
  )
}

export default Work