import { Button } from '@mui/material'
import React, { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAppDispatch } from '../../../State/Store'
import { paymentSuccess } from '../../../State/customer/OrderSlice'

const PaymentSuccess = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
        const orderId = searchParams.get("orderId");
        const paymentId = searchParams.get("paymentId");
    const dispatch = useAppDispatch()
    useEffect(()=>{
        dispatch(paymentSuccess({paymentId:paymentId || "",jwt:localStorage.getItem("jwt")|| "",paymentOrderId:orderId||""}))
    },[orderId,paymentId])
  return (
    <div className='min-h-[90vh] flex justify-center items-center'>
        <div className="bg-primary-color text-white  p-8  w-[90%] lg:w-[25%] border rounded-md h-[40vh] 
        flex flex-col gap-7 items-center justify-center">
            <h1 className='text-3xl font-semibold'>Congratulations!</h1>
            <h1 className='text-2xl font-semibold'>Your order get success</h1>
            <div className="">
                <Button color='secondary' variant='contained' onClick={()=>navigate("/")}>Shopping More</Button>
            </div>
        </div>
    </div>
  )
}

export default PaymentSuccess
