import React, { useEffect, useState } from 'react'
import "./ProductCard.css"
import Button from '@mui/material/Button'
import { Favorite, ModeComment } from '@mui/icons-material'
import { teal } from '@mui/material/colors'
import type { Product } from '../../../types/ProductType'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import { addProductToWishlist, getWishlistByUserId } from '../../../State/customer/WishlistSlice'
import ChatbotForm from '../../components/Chatbot/ChatbotForm'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
const images = [
    "https://m.media-amazon.com/images/I/712iPqGUc4L._AC_UL480_FMwebp_QL65_.jpg",
    "https://m.media-amazon.com/images/I/71FEmf-htQL._AC_UL480_FMwebp_QL65_.jpg",
]
const ProductCard = ({item}:{item:Product}) => {
    const [currentImage,setCurrentImage] = useState(0)
    const [isHovered,setIsHovered] = useState(false);
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const {wishlist} = useAppSelector(store=>store)
    const [open,setOpen] = useState(false)
    const handlePopup = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        setOpen(!open);
        };

    useEffect(()=>{
        dispatch(getWishlistByUserId())

    },[])
    useEffect(()=>{  
        let interval:any
        if(isHovered){
            interval = setInterval(()=>{
                setCurrentImage((prevImage)=>(prevImage+1) % item.images.length)
            },1000);
        }
        return ()=>clearInterval(interval)
    },[isHovered])
    const handleWishlist = (e:React.MouseEvent<HTMLButtonElement>)=>{
        e.stopPropagation()
        item.id && dispatch(addProductToWishlist({productId:item.id}))
    }

    const isInWishlist = wishlist.wishlist?.products?.some(
    (product) => item.id === product.id 
  );
  return (
    <div onClick={()=>navigate(`/product-details/${item.category?.categoryId}/${item.title}/${item.id}`)} className='group px-4 relative'>
        <div className="card"
        onMouseEnter={()=>setIsHovered(true)} onMouseLeave={()=>setIsHovered(false)}>
            {
                item.images.map((item,index)=><img className='card-media object-top' src={item} 
                style={{transform:`translateX(${(index-currentImage) * 100}%)`}}
                alt="" />)
            }
            {
             isHovered &&   <div className="indicator flex flex-col items-center space-y-2">
                    <div className="flex gap-3">
                        <Button onClick={(e)=>handleWishlist(e)} variant='contained' color='secondary'>
                            {isInWishlist ? (
                                <Favorite sx={{ color: teal[500] }} />
                            ) : (
                                <FavoriteBorderIcon  />
                            )}
                        </Button>
                        <Button onClick={(e)=> handlePopup(e)} variant='contained' color='secondary'>
                            <ModeComment sx={{color:teal[500] }}  />
                        </Button>
                    </div>
                </div>
            }
        </div>
        <div className="details pt-3 space-y-1 group-hover-effect rounded-md">
            <div className="name">
                <h1>{item.seller?.businessDetails.businessName}</h1>
                <p>{item.title}</p>
            </div>
            <div className="price flex items-center gap-3">
                <span className='font-sans text-gray-800'>$ {item.sellingPrice}</span>
                <span className='thin-line-through text-gray-400'>$ {item.mrpPrice}</span>
                <span className='text-primary-color'>{item.discountPercentage}%</span>
            </div>
        </div>
        {open && (
        <ChatbotForm setOpen={setOpen} item={item}/>
      )}
    </div>
  )
}

export default ProductCard
