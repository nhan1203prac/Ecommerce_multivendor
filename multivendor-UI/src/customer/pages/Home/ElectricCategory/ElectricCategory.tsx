import React from 'react'
import ElectricCategoryCard from './ElectricCategoryCard'
import { useAppSelector } from '../../../../State/Store'

const ElectricCategory = () => {
  const {homeCategory}=useAppSelector(store=>store)
  return (
    <div className='flex flex-wrap justify-between py-5 lg:px-20 border-b'>
        {
            homeCategory.homePageDate?.electricCategories.map((item:any)=> <ElectricCategoryCard item={item}/>)
        }
      
    </div>
  )
}

export default ElectricCategory
