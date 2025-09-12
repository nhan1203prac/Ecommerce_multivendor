import React, { useEffect, useState } from 'react'
import StarIcon from '@mui/icons-material/Star';
import { teal } from '@mui/material/colors';
import { Button, Divider } from '@mui/material';
import { AddShoppingCart, Favorite, LocalShipping, Shield, Wallet, WorkspacePremium } from '@mui/icons-material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import SimilarProduct from './SimilarProduct';
import ReviewCard from '../Review/ReviewCard';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { fetchProductById } from '../../../State/customer/ProductSlice';
import CardItem from '../Cart/CardItem';
const PageDetail = () => {
  const [quantity, setQuantity] = useState(1)
  const {productId} = useParams()
  const {product} = useAppSelector(store=>store)
  const dispatch = useAppDispatch()
  const [activeImage,setActiveImage] = useState(0)

  useEffect(()=>{
    dispatch(fetchProductById(Number(productId)))
  },[productId])

  const handleChangeImageActive = (index:number)=>{
    setActiveImage(index)
  }
  return (
    <div className='px-5 lg:px-20 pt-10'>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10  ">
            <section className='flex flex-col lg:flex-row gap-5'>
                <div className="w-full lg:w-[15%] flex flex-wrap lg:flex-col gap-3">
                    {product.product?.images.map((item:any,index:any)=><img onClick={()=>handleChangeImageActive(index)} className='lg:w-full w-[50px] cursor-pointer rounded-md' src={item}/>)}
                </div>
                <div className="w-full lg:w-[85%]">
                    <img className='w-full' src={product.product?.images[activeImage]} alt="" />
                </div>
            </section>
            <section>
              <h1 className='font-bold text-lg text-primary-color'>
                {product.product?.seller?.businessDetails.businessName}
              </h1>
              <p className='text-gray-500 font-semibold'>
                {product.product?.title}
              </p>
              <div className="flex justify-between items-center py-2 border w-[180px] px-3 pt-5 mt-5" >
                  <div className="flex gap-1 items-center">
                      <span>4</span>
                      <StarIcon sx={{color:teal[500],fontSize:"17px",}}/>
                  </div>
                  <Divider orientation='vertical' flexItem/>
                  <span>
                    234 Ratings
                  </span>
              </div>

              <div className="flex price items-center gap-3 mt-5 text-2xl">
                  <span className='font-sans text-gray-800'>
                      ${product.product?.sellingPrice}
                  </span>
                  <span className='line-through text-gray-400'>
                    ${product.product?.mrpPrice}
                  </span>
                  <span className='text-primary-color font-semibold'>
                    {product.product?.discountPercentage}%
                  </span>
              </div>
              <div className="mt-7 space-y-3 ">
                  <div className="flex items-center gap-4">
                    <Shield sx={{color:teal[500]}}/>
                    <p>Authentic & Quality Assured</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <WorkspacePremium sx={{color:teal[500]}}/>
                    <p>100% money back guarantee</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <LocalShipping sx={{color:teal[500]}}/>
                    <p>Free shipping & Returns</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Wallet sx={{color:teal[500]}}/>
                    <p>pay on delivery might be available</p>
                  </div>
              </div>

              <div className="mt-7 space-y-2">
                  <h1>QUANTITY</h1>
                  <div className="flex items-center gap-2 w-[140px] justify-between">
                      <Button disabled = {quantity==1} onClick={()=>setQuantity(quantity-1)}>
                        <RemoveIcon/>
                      </Button>
                      <span>
                        {quantity}
                      </span>
                      <Button onClick={()=>setQuantity(quantity+1)}>
                        <AddIcon/>
                      </Button>
                  </div>
              </div>
              <div className="mt-12 flex items-center gap-5">
                  <Button fullWidth variant='contained' sx={{py:"1rem"}} startIcon={<AddShoppingCart/>}>
                      Add To Bag
                  </Button>
                  <Button fullWidth variant='outlined' sx={{py:"1rem"}} startIcon={<Favorite/>}>
                      WHISHLIST
                  </Button>
              </div>
              <div className="mt-5">
                  <p>{product.product?.description}</p>
              </div>
              <div className="mt-7 space-y-5">
                  <ReviewCard/>
                  <Divider/>
              </div>
            </section>
        </div>
        <div className="mt-20">
            <h1 className='text-lg font-bold'>Similar Product</h1>
            <div className="pt-5">
            <SimilarProduct/>

            </div>
        </div>
    </div>
  )
}

export default PageDetail
