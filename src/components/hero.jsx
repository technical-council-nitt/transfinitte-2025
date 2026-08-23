
import React from 'react'
import { herobg, heroTwo, mobilehero } from '../assets';


const Hero = () => {
  return (
    <>
      <div 
        className='hidden sm:flex bg-black w-full h-[100vh] flex-col items-center relative hero-bg'
        style={{
          backgroundImage: `url(${herobg})`,
          backgroundSize: '100% auto',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <h1 className="hero-title neon-white absolute top-[10vh] left-0 right-0 w-full text-center text-5xl md:text-6xl lg:text-7xl z-20 pointer-events-none">
          Ready to Hack?
        </h1>
      </div>

      <div 
        className='flex sm:hidden bg-black w-full h-[70vh] flex-col items-center relative mobilehero-bg'
        style={{
          backgroundImage: `url(${mobilehero})`,
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto'
        }}
      >
        <h1 className="hero-title neon-white absolute top-[12vh] left-0 right-0 w-full text-center text-4xl z-20 pointer-events-none">
          Ready to Hack?
        </h1>
        <img 
          src={heroTwo} 
          alt="Hero Two" 
          className="absolute top-[28vh] left-1/2 transform -translate-x-1/2 w-auto h-auto max-w-full object-contain"
          style={{ zIndex: 10 }}
        />
      </div>
    </>
  )
}

export default Hero
