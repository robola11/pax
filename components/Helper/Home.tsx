"use client"
import React, { useEffect } from 'react'
import Hero from './Home/Hero/Hero'
import About from './Home/About/About'
import Services from './Home/Services/Services'
import Work from './Home/Work/Work'
import Project from './Home/Project/Project'
import Blog from './Home/Blog/Blog'
import Contact from './Home/Contact/Contact'
import Footer from './Home/Footer/Footer'
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles


const Home = () => {

  useEffect(()=>{
    const initAOS=async()=>{
      await import("aos");
      AOS.init({
        duration:1000,
        easing:"ease",
        once:true,
        anchorPlacement:"top-bottom",
      })
    }
    initAOS();
  },[])
  return (
    <div className='overflow-hidden'>
        <Hero />
        <About />
        <Services />
        <Work />
        <Project />
        <Blog />
        <Contact />
       
    </div>
  )
}

export default Home