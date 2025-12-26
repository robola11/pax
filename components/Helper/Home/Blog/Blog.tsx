import React from 'react'
import BlogCard from './BlogCard'

const Blog = () => {
  return (
    <div id='blog' className='pt-16 pb-16 bg-white'>
          <h1 className='text-lg text-center font-medium tracking-widest text-[#b69974]'>
            Blog
        </h1>
       <h1 className='text-3xl md:text-5xl mt-4 font-bold text-center'>
            Latest News and Articles <br /> from our Blog</h1>
               <div className='w-[80%] mt-20 mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6'>
                <div data-aos="fade-left"
            data-aos-anchor-placement="top-center" data-aos-delay="0">
                    <BlogCard image="/images/b1.png"
                      title="Per aumento de cachacis, Interessantiss quisso pudia" />
                </div>
                  <div data-aos="fade-left"
            data-aos-anchor-placement="top-center" data-aos-delay="100">
                    <BlogCard image="/images/b2.png"
                title="Per aumento de cachacis, Interessantiss quisso pudia" />
                </div>
                  <div data-aos="fade-left"
            data-aos-anchor-placement="top-center" data-aos-delay="200">
                    <BlogCard image="/images/b3.png"
                    title="Per aumento de cachacis, Interessantiss quisso pudia" />
                </div>
                 </div>
    </div>
  )
}

export default Blog