import React from 'react'
import ReviewCard from './ReviewCard'
import { Divider } from '@mui/material'

const Review = () => {
  return (
    <div className='p-5 lg:px-20 flex flex-col lg:flex-row gap-20'>
        <section className='w-full md:w-1/2 lg:w-[30%] space-y-2'>
            <img src="https://m.media-amazon.com/images/I/81SIfJkBVTL._AC_UF480,600_SR480,600_.jpg" alt="" />
            <div className="">
                <div className="">
                    <p>Nautica store</p>
                    <p className='text-lg text-gray-600'>Men's White Shirt</p>
                </div>
                <div className="flex price items-center gap-3 mt-5 text-2xl">
                  <span className='font-sans text-gray-800'>
                      $20
                  </span>
                  <span className='line-through text-gray-400'>
                    $23
                  </span>
                  <span className='text-primary-color font-semibold'>
                    60%
                  </span>
              </div>
            </div>
        </section>
        <section className='space-y-5 w-full'>
            {[1,1,1,1,1,1].map((item)=><div className='space-y-3'>
                <ReviewCard/>
                <Divider/>
            </div>)}
        </section>
    </div>
  )
}

export default Review
