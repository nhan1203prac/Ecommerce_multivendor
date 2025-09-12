import React from 'react'
import "./ShopByCategory.css"
const ShopByCategoryCard = ({item}:{item:any}) => {
  return (
    <div className='flex gap-3 flex-col justify-center items-center  group cursor-pointer'>
        <div className="custome-border w-[150px] h-[150px] rounded-full bg-primary-color">
            <img className='group-hover:scale-95 transition-transform duration-700 object-cover 
            object-top  w-full h-full rounded-full'
             src={item.image} alt="" />
        </div>
        <h1>{item.name}</h1>
    </div>
  )
}

export default ShopByCategoryCard
