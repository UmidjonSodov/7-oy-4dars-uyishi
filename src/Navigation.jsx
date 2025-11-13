import React from 'react'
import Logo from './assets/Logo.png'
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import IncompleteCircleIcon from '@mui/icons-material/IncompleteCircle';
function Navigation() {
  return (
    <div className='w-full h-[80px] bg-white shadow-md sticky top-0 z-50'>
    <div className='flex justify-between text-center p-6 container mx-auto'>
        <div className='flex text-center items-center space-x-2'>
            <img src={Logo} alt="" /> 
            <span className='font-bold text-[18px]'>MyCourse.io</span>
        </div>
        <div>
            <input type="text" placeholder='Search for course' className='w-[350px] h-[30px] rounded-full focus:outline-none bg-gray-100/40 py-2 px-3'  />
            <SearchIcon className='relative right-6 cursor-pointer hover:text-gray-500 duration-300 '/>
        </div>
        <div className='flex  items-center  space-x-4'>
            <ShoppingCartIcon className='cursor-pointer hover:text-gray-500 duration-300'/>
            <button className='cursor-pointer border-2 rounded-lg px-3 py-1 text-[16px] font-[500]'>Login</button>
             <button className='cursor-pointer bg-emerald-300 rounded-[18px] px-3 py-2 text-[16px] ml-2 text-white font-[600] text-center'> <IncompleteCircleIcon fontSize='small' className='text-white'/> Sign Up</button>
        </div>
    </div>
    </div>
  )
}

export default Navigation
