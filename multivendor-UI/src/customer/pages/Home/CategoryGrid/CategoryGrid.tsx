import React from 'react'

const CategoryGrid = () => {
  return (
    <div className='grid gap-4 grid-rows-12 grid-cols-12 lg:h-[600px] px-5 lg:px-20'>
        <div className="col-span-3 row-span-12 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsTKTVAK7d6TBmOaZtpMw4y5iPBfwWJYU6CA&s" 
            alt="" />
        </div>
        <div className="col-span-2 row-span-6 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwtJvFE93T1XB2oyzwUj6cLb3hpL-YBOdQXA&s" 
            alt="" />
        </div>
        <div className="col-span-4 row-span-6 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbgqp4P_R4whsGmrWkhhYer7PDdVuvfBlx8Q&s" 
            alt="" />
        </div>
        <div className="col-span-3 row-span-12 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://media.johnlewiscontent.com/i/JohnLewis/mw-nav3-230425?fmt=auto" 
            alt="" />
        </div>
        <div className="col-span-4 row-span-6 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw19f3b313/images/Titan/Catalog/90177TM03_2.jpg?sw=600&sh=600" 
            alt="" />
        </div>
        <div className="col-span-2 row-span-6 text-white">
            <img  className="h-full w-full object-cover  rounded-md" src="https://images-na.ssl-images-amazon.com/images/I/81rEkAbEObL.jpg" 
            alt="" />
        </div>
    </div>
  )
}

export default CategoryGrid
