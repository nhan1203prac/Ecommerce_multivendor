import React from 'react'
import HomeCategoryTable from './HomeCategoryTable'
import { useAppSelector } from '../../../State/Store'

const ShopByCategoryTable = () => {
  const {homeCategory} = useAppSelector(store=>store)
  return (
    <div>
        <HomeCategoryTable data = {homeCategory.homePageDate?.shopByCategories}/>
    </div>
  )
}

export default ShopByCategoryTable
