import React from 'react'

function Header() {
  return (
    <div className='p-3 shadow-sm flex justify-between items-center px-5'>
        <div className='flex items-center gap-2'>
            <img src='/logo.svg' className='w-[40px] h-[40px]' />
            <h2 className='font-bold text-xl'>AI-Trip-Planner</h2>
        </div>
        <div>
            <button className='bg-black text-white px-5 py-2 rounded-full text-sm font-medium'>Sign In</button>
        </div>
    </div>
  )
}

export default Header