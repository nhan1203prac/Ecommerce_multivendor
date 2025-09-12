import React from 'react'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import { useFormik } from 'formik'
import { Button, CircularProgress, TextField } from '@mui/material'
import { sendLoginSignupOtp, signin } from '../../../State/AuthSlice'
import { useNavigate } from 'react-router-dom'

const LoginForm = () => {
    const dispatch = useAppDispatch()
    const {auth} = useAppSelector(store=>store)
    const navigate= useNavigate()
  const formilk = useFormik({
      initialValues:{
        email:"",
        otp:"",
      },
      onSubmit:async(values)=>{
        const resultAction = await dispatch(signin(values))
        if(signin.fulfilled.match(resultAction)){
          const {role} = resultAction.payload
          if (role === "ROLE_CUSTOMER") {
            navigate("/");
          } else {
            navigate("/admin");
          }
          
        }
      }
      
    })

      const handleSendOtp = ()=>{
        dispatch(sendLoginSignupOtp(formilk.values.email))
      }
  
  return (
    <div>
        <h1 className='text-center font-bold text-xl text-primary-color pb-8'>Login</h1>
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

export default LoginForm
