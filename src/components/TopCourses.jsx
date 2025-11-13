import React from 'react'
import Design from '../assets/Placeholder 1.png'
import Vue from '../assets/Vue-couse.png'
import Developer from '../assets/Thumbnail.png'
import HeroDev from '../assets/Thumbnail-1.png'
import { Rate } from 'antd';
import PersonIcon from '@mui/icons-material/Person';
import Rohene from '../assets/Rhône.png'
function TopCourses() {
   
    const MapImg = [
        {
            id:1,
            img:Design,
            title: "Adobe Illustrator Scretch Course",
            name: "Kitani Studio",
            rate: <Rate allowHalf defaultValue={4.5} fontSize='medium'/>,
            price: "$24.92",
            disprice: "$32.90"
        },
   
        {
            id:4,
            img:Vue,
            title: "Adobe Illustrator Scretch Course",
            name: "Kitani Studio",
            rate: <Rate allowHalf defaultValue={4.5} />,
            price: "$24.92",
            disprice: "$32.90"
        },
   
        {
            id:3,
            img:Developer,
            title: "Adobe Illustrator Scretch Course",
            name: "Kitani Studio",
            rate: <Rate allowHalf defaultValue={4.5} />,
            price: "$24.92",
            disprice: "$32.90"
        },
        {
            id:4,
            img:HeroDev,
            title: "Adobe Illustrator Scretch Course",
            name: "Kitani Studio",
            rate: <Rate allowHalf defaultValue={4.5} />,
            price: "$24.92",
            disprice: "$32.90"
        },
   
        
    ]
  return (
    <div className='mt-43  text-center flex flex-col container mx-auto'>
        <h1 className='text-3xl font-bold'>Browse Our Top Courses</h1>
        <div className=' space-x-8 text-center mt-4'>
            <span className='inline-block text-[18px] font-[500] border-b-4 border-teal-500 pb-1 cursor-pointer'>Design</span>
            <span className='text-[18px] font-[500] cursor-pointer '>Developer</span>
            <span className='text-[18px] font-[500] cursor-pointer '>Business</span>
            <span className='text-[18px] font-[500] cursor-pointer '>Marketing</span>
            <span className='text-[18px] font-[500] cursor-pointer '>Photography</span>
        </div>

        {/* Courses */}
            <div className='grid grid-cols-4 gap-6 mt-10 px-20'>
                {MapImg.map((item) => (
                    <div key={item.id} className=' rounded-md p-4 text-left hover:shadow-lg transition w-[292px] h-[310px]'>
                        <img src={item.img} alt="Course" className='mb-4 max-w-max relative bottom-4'/>
                        <h2 className='font-bold text-[16px] relative bottom-6'>{item.title}</h2>
                        <p className='text-teal-600 relative bottom-4 items-center cursor-pointer '> <PersonIcon className='text-gray-500'/> {item.name}</p>
                        <div className='flex items-center gap-2 relative bottom-2'>{item.rate}
                            <span className='text-gray-600'>(1.2k)</span>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className=' text-2xl font-bold'>{item.price}</span>
                        <span className='text-gray-600 text-[19px] line-through'>{item.disprice}</span>
                        </div>

                    </div>
                ))}
            </div>

        {/*  45 % discount */}
        
        <div className='border rounded-md w-full h-[310px] mt-15 bg-teal-950/100 flex flex-col items-start p-20 justify-between'>
                <h1 className='text-white text-3xl font-bold'>Join Klevr now to get 35% off</h1>
                <p className='text-white text-[18px] mt-4 text-start'>With our responsive themes and mobile and desktop apps, <br />enjoy a seamless experience on any device so will your blog the best visitors</p>
                <button className='px-4 py-2 cursor-pointer rounded-[4px] mt-5 bg-teal-500 text-white font-[600]'>Join Klevr</button>

                <div className='relative bottom-62 flex-1 left-193 transform translate-x-1/2 '>
                    <img src={Rohene} alt="404 Not Found" className='max-w-max object-cover h-max' />
                </div>
        </div>

    </div>
  )
}

export default TopCourses
