import { Button, CircularProgress, TextField } from '@mui/material'
import { useFormik } from 'formik'
import React from 'react'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import { sendLoginSignupOtp, signin } from '../../../State/AuthSlice'
import { sellerLogin } from '../../../State/seller/SellerAuth'
import { useNavigate } from 'react-router-dom'

const SellerLoginForm = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const formilk = useFormik({
    initialValues:{
      email:"",
      otp:"",
    },
    onSubmit:async(values)=>{
            const resultAction = await dispatch(sellerLogin(values))
            if(sellerLogin.fulfilled.match(resultAction)){
              const {role} = resultAction.payload
              if (role === "ROLE_SELLER") {
                navigate("/seller");
              } 
              
            }
          }
  })

  const {auth} = useAppSelector(store=>store)
  const handleSendOtp = ()=>{
    dispatch(sendLoginSignupOtp(formilk.values.email))
  }

 
  return (
    <div className=''>
      <h1 className='text-center font-bold text-xl text-primary-color pb-5'>Login As Seller</h1>
        <div className="space-y-5">
          <TextField fullWidth 
                                                    name='email' 
                                                    label="Email" 
                                                    value={formilk.values.email} 
                                                    onChange={formilk.handleChange}
                                                    error={formilk.touched.email && Boolean(formilk.errors.email)}
                                                    helperText={formilk.touched.email && formilk.errors.email}
                                                    />

          {auth.otpSent && <div className='space-y-2'>
            <p className='font-medium text-sm opacity-20'>Enter otp send to your email</p>
             <TextField fullWidth 
                                                    name='otp' 
                                                    label="Otp" 
                                                    value={formilk.values.otp} 
                                                    onChange={formilk.handleChange}
                                                    error={formilk.touched.otp && Boolean(formilk.errors.otp)}
                                                    helperText={formilk.touched.otp && formilk.errors.otp}
                                                    /></div>}
                                                    {auth.otpSent ? <Button onClick={()=>formilk.handleSubmit()} fullWidth variant='contained' sx={{py:"11px"}}>Login</Button>:
                                                          <Button onClick={()=>handleSendOtp()} fullWidth variant='contained' sx={{py:"11px"}}>{auth.loading?<CircularProgress/>:"Send otp"}</Button>
                                                                                                                }
        </div>
    </div>
  )
}

export default SellerLoginForm
