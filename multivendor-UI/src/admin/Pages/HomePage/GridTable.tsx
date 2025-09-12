import React from 'react'
import HomeCategoryTable from './HomeCategoryTable'
import { useAppSelector } from '../../../State/Store'

const GridTable = () => {
    const {homeCategory} = useAppSelector(store=>store)
  
  return (
    <div>
        <HomeCategoryTable data={homeCategory.homePageDate?.grid || []}/>
    </div>
  )
}

export default GridTable
