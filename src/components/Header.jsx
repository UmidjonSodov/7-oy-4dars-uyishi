import React from 'react'
import Home from '../assets/home-img.webp'
function Header() {
  return (
    <div className='relative w-full h-[700px]'>
        <img src={Home} alt="404 Not Found" className='w-full h-full object-cover absolute inset-0'/>
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
            <h1 className='text-gray-400 text-5xl font-bold relative bottom-15'>Learn something new everyday.</h1>
            <p className='text-white text-2xl'>Become professionals and ready to join the world.</p>
        </div>

            {/* Box */}
            <div className='w-[1200px] h-[210px] bg-white relative top-150 left-1/2 transform -translate-x-1/2 shadow-lg rounded-[20px] p-8'>
                <h2 className='font-bold text-[22px] mb-6'>What do you want to learn?</h2>
                <div className='flex gap-4 items-center relative top-2 space-x-9'>
                    <input type="text" placeholder='Find courses, skills, software, etc' className=' w-100  px-4 py-3 bg-gray-100/40 rounded-lg border text-gray-700 border-gray-200/30 focus:outline-none focus:border-teal-500' />
                    <p className='px-4 py-3 w-50 bg-gray-100/40 rounded-lg border text-gray-500 border-gray-200/30 focus:outline-none focus:border-teal-500'> Categories </p>
                    <p className='px-4 py-3 w-50 bg-gray-100/40 rounded-lg border text-gray-500 border-gray-200/30 focus:outline-none focus:border-teal-500'>Topic</p>
                    <button className='px-13 py-3 bg-teal-500 text-white rounded-full font-semibold hover:bg-teal-600 transition cursor-pointer'>Search</button>
                </div>
            </div>
    </div>
  )
}

export default Header
