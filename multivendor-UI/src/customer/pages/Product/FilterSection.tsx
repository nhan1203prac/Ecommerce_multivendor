import { Button, Divider, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import { teal } from '@mui/material/colors'
import React, { useState } from 'react'
import { colors } from '../../../data/filter/color'
import { useSearchParams } from 'react-router-dom'
import { price } from '../../../data/filter/price'
import { discount } from '../../../data/filter/discount'

const FilterSection = () => {
  const [expandColor, setExpandColor] = useState(false)
  const [expandBrand, setExpandBrand] = useState(false)

  const [searchParams,setSearchParams] = useSearchParams()
  const handleColorToggle = ()=>{
    setExpandColor(!expandColor)
  }

  const updateFilterParams = (e:any)=>{
    const {value,name} = e.target
    console.log("name - value", name,value)
    if(value){
      searchParams.set(name,value)

    }else{
      searchParams.delete(name)
    }
    setSearchParams(searchParams)
  }

  const clearAllFilter = ()=>{
    // console.log("clearAllFilter ",searchParams)
    // searchParams.forEach((value,key)=>{
    //   searchParams.delete(key);
    // })
    // setSearchParams(searchParams)

    const keysToDelete = Array.from(searchParams.keys());
    keysToDelete.forEach((key) => {
      searchParams.delete(key);
    });
    setSearchParams(searchParams);
  }
  return (
    <div className='-z-50 space-y-5 bg-white'>
        <div className="flex items-center justify-between h-[40px] px-9 lg:border-r">
            <p>Filters</p>
            <Button onClick={clearAllFilter} size='small' className='text-teal-600 cursor-pointer font-semibold'>Clear all</Button>
        </div>
        <Divider/>
        <div className="px-9 space-y-6">
            <section>
          <FormControl>
            <FormLabel className='text-2xl font-semibold' id='color' 
            sx={{fontSize:"16px", fontWeight:"bold" ,color:teal[500], pb:"14px"}}>Color</FormLabel>
            <RadioGroup
              aria-labelledby="color"
              defaultValue=""
              name="color"
              onChange={updateFilterParams}
            >
              {colors.slice(0,expandColor?colors.length:5).map((item,index)=><FormControlLabel value={item.name} control={<Radio />} label={
                <div className='flex items-center gap-3'>
                  <p>{item.name}</p>
                  <p style={{backgroundColor:item.hex}} className={` h-5 w-5 rounded-full border ${item.name ==="White"?"border":""}`}></p>
                </div>
              } />)}
          
             
            </RadioGroup>
          </FormControl>
          <div className="">
              <button onClick={handleColorToggle} className='text-primary-color cursor-pointer hover:text-teal-900 flex items-center'>
                {expandColor?"hide": `+${colors.length-5} more`}
              </button>
          </div>
        </section>
        <section>
          <FormControl>
            <FormLabel className='text-2xl font-semibold' id='price' 
            sx={{fontSize:"16px", fontWeight:"bold" ,color:teal[600], pb:"14px"}}>Price</FormLabel>
            <RadioGroup
              aria-labelledby="price"
              defaultValue=""
              name="price"
              onChange={updateFilterParams}
            >
              {price.map((item,index)=>
              <FormControlLabel key={item.name} value={item.value} control={<Radio />} label={
                <div className='flex items-center gap-3'>
                  <p>{item.name}</p>
                </div>
              } />)}
          
             
            </RadioGroup>
          </FormControl>
         
        </section>
         <section>
          <FormControl>
            <FormLabel className='text-2xl font-semibold' id='price' 
            sx={{fontSize:"16px", fontWeight:"bold" ,color:teal[500], pb:"14px"}}>Discount</FormLabel>
            <RadioGroup
              aria-labelledby="discount"
              defaultValue=""
              name="discount"
              onChange={updateFilterParams}
            >
              {discount.map((item,index)=><FormControlLabel value={item.value} key={item.name} control={<Radio />} label={
                item.name
              } />)}
          
             
            </RadioGroup>
          </FormControl>
        
        </section>
        </div>
    </div>
  )
}

export default FilterSection
