import React from 'react'
import { menLevelTwo } from '../../../data/category/levelTwo/menLevelTwo'
import { womanLevelTwo } from '../../../data/category/levelTwo/womanLevelTwo'
import { electronicsLevelTwo } from '../../../data/category/levelTwo/electronicsLevelTwo '
import { homeFurnitureLevelTwo } from '../../../data/category/levelTwo/homeFurnitureLevelTwo '
import { menLevelThree } from '../../../data/category/levelThree/menLevelThree'
import { womanLevelThree } from '../../../data/category/levelThree/womanLevelThree'
import { electronicsLevelThree } from '../../../data/category/levelThree/electronicsLevelThree'
import { furnitureLevelThree } from '../../../data/category/levelThree/furnitureLevelThree'
import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const categoryTwo:{[key:string]:any[]}={
    men:menLevelTwo,
    woman:womanLevelTwo,
    electronics:electronicsLevelTwo,
    home_furniture:homeFurnitureLevelTwo,
}

const categoryThree:{[key:string]:any[]}={
    men:menLevelThree,
    woman:womanLevelThree,
    electronics:electronicsLevelThree,
    home_furniture:furnitureLevelThree
}


const CategorySheet = ({selectedCategory,setShowSheet}:any) => {
    const childCategory = (category:any,parentCategoryId:any)=>{
        return category.filter((child:any)=>child.parentCategoryId == parentCategoryId)
    }

    const navigate = useNavigate()
  return (
    <Box sx={{zIndex:1}} className="bg-white shadow-lg lg:h-[500px] overflow-y-auto ">
        <div className="flex text-sm flex-wrap">
            {
                categoryTwo[selectedCategory].map((item,index)=><div className={`p-8 lg:w-[20%] ${index%2==0?"bg-state-50":"bg-white"}`}>
                    <p className='text-primary-color mb-5 font-semibold'>{item.name}</p>
                    <ul className='space-y-3'>
                        {childCategory(categoryThree[selectedCategory],item.categoryId).map((item:any)=><div>
                            <li onClick={()=>navigate("/products/"+item.categoryId)} className='hover:text-primary-color cursor-pointer '>{item.name}</li>
                        </div>)}
                    </ul>
                </div>)
            }
        </div>
    </Box>
  )
}

export default CategorySheet
