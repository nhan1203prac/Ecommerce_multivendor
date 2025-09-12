import React, { useEffect, useState } from 'react'
import CardItem from './CardItem'
import { Close, LocalOffer } from '@mui/icons-material'
import { teal } from '@mui/material/colors'
import { Alert, Button, IconButton, TextField } from '@mui/material'
import PricingCard from './PricingCard'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import { fetchUserCart } from '../../../State/customer/CartSlice'
import { string } from 'yup'
import { applyCoupon } from '../../../State/customer/CouponSlice'

const Cart = () => {
    const [couponCode, setCounponCode] = useState("")

    const handleChange = (e:any)=>{
        console.log("coupon code ",couponCode)
        setCounponCode(e.target.value)
    }
    
    const navigate = useNavigate()
    const {cart,coupon} = useAppSelector(store=>store)

    const dispatch = useAppDispatch()
    useEffect(()=>{
        dispatch(fetchUserCart(localStorage.getItem("jwt")))
    },[])

    const handleApplyOrRemoveCoupon = (apply: string) => {
    const code = couponCode || cart.cart?.couponCode || "";
    if (code !== "") {
        dispatch(applyCoupon({
            apply,
            code,
            orderValue: cart.cart?.totalSellingPrice || 0,
            jwt: localStorage.getItem("jwt") || ""
        }))
    }
}

    useEffect(()=>{
        const code = cart.cart?.couponCode
        setCounponCode(code||"")
    },[])
   
  return (
    <div className='pt-10 px-5 sm:px-10 md:px-60 min-h-screen'>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="cartItemSection lg:col-span-2 space-y-3">
                {cart.cart && cart.cart.cartItems && cart.cart.cartItems.length > 0 ? (
                    cart.cart.cartItems.map((item) => <CardItem key={item.id} item={item} />)
                    ) : (
                    <img src="https://i.pinimg.com/736x/2e/ac/fa/2eacfa305d7715bdcd86bb4956209038.jpg" />
                    )}

            </div>
            <div className="col-span-1 text-sm space-y-3 "> 
                <div className="border rounded-md px-5 py-3 space-y-5">
                    <div className="">
                        <div className="flex gap-3 text-sm items-center">
                            <div className="flex gap-3 text-sm items-center">
                                <LocalOffer sx={{color:teal[600],fontSize:"17px"}}/> 
                            </div>
                            <span >Apply Coupons</span>

                        </div>
                        {coupon?.error && <Alert severity="error">Coupon already used</Alert>}
              {cart?.cart?.couponCode && (
                <Alert severity="success">Coupon applied successfully!</Alert>
              )}
                        {
                            !cart.cart?.couponCode? <div className="mt-2 flex justify-between items-center">
                            <TextField onChange={handleChange} id="outlined-basic" label="Outlined" variant="outlined" placeholder='coupon code' size='small' />
                            <Button onClick={()=>handleApplyOrRemoveCoupon("true")} size='small'>
                                Apply
                            </Button>
                        </div>
                        :<div className='flex '>
                            <div className="p-1 pl-5 pr-3 border rounded-md flex gap-2 items-center">
                                <span className=''>{coupon.cart?.couponCode} Applied</span>
                                <IconButton size='small' onClick={()=>handleApplyOrRemoveCoupon("false")}> 
                                    <Close className='text-red-600'/>
                                </IconButton>
                            </div>
                        </div>
                        }
                    </div>
                </div>
                <div className="border rounded-md">
                    <PricingCard cart={cart.cart}/>
                    <div className="">
                        <Button  onClick={()=>navigate("/checkout")} sx={{py:"11px"}} variant='contained'fullWidth>Buy now</Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Cart
