<Link to={'/create-trip'}>
    <button className='bg-black text-white p-3 px-5 rounded-lg'>Get Started, It's Free</button>
</Link>

import React from 'react'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      <h1 className='font-extrabold text-[50px] text-center mt-16'>
        <span className='text-[#f56551]'>Discover Your Next Adventure with AI:</span> <br/> 
        Personalized Itineraries at Your Fingertips
      </h1>
      <p className='text-xl text-gray-500 text-center'>
        Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.
      </p>
      <button className='bg-black text-white p-3 px-5 rounded-lg'>Get Started, It's Free</button>
    </div>
  )
}

export default Hero
