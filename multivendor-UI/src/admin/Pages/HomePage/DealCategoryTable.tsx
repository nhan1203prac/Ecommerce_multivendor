import React from 'react'
import HomeCategoryTable from './HomeCategoryTable'
import { useFormik } from 'formik'
import { useAppSelector } from '../../../State/Store'

const DealCategoryTable = () => {
   const {homeCategory} = useAppSelector(store=>store)
  return (
    <div>
      <HomeCategoryTable data={homeCategory.homePageDate?.dealCategories}/>
    </div>
  )
}

export default DealCategoryTable
