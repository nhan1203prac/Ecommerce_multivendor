import React from 'react'
import HomeCategoryTable from './HomeCategoryTable'
import { useAppSelector } from '../../../State/Store'

const ElectronicTable = () => {
  const {homeCategory} = useAppSelector(store=>store)
  return (
    <div>
        <HomeCategoryTable data={homeCategory.homePageDate.electricCategories}/>
    </div>
  )
}

export default ElectronicTable
