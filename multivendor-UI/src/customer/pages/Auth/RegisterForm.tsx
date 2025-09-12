import React from 'react'
import { useAppDispatch } from '../../../State/Store'
import { useFormik } from 'formik'
import { sendLoginSignupOtp } from '../../../State/AuthSlice'
import { Button, TextField } from '@mui/material'

const RegisterForm = () => {
    const dispatch = useAppDispatch()
      
      const formilk = useFormik({
          initialValues:{
            email:"",
            otp:"",
            fullName:"",
          },
          onSubmit:(values)=>{
            console.log(values)
            // dispatch()
          }
          
        })
    
          const handleSendOtp = ()=>{
            dispatch(sendLoginSignupOtp(formilk.values.email))
          }
      
  return (  
    <div>
        <h1 className='text-center font-bold text-xl text-primary-color pb-8'>Signup</h1>
        <div className="space-y-5">
                          <TextField fullWidth 
                                                                    name='email' 
                                                                    label="Email" 
                                                                    value={formilk.values.email} 
                                                                    onChange={formilk.handleChange}
                                                                    error={formilk.touched.email && Boolean(formilk.errors.email)}
                                                                    helperText={formilk.touched.email && formilk.errors.email}
                                                                    />
                
                          {true && <div className='space-y-5'>
                            <p className='font-medium text-sm opacity-20'>Enter otp send to your email</p>
                             <TextField fullWidth 
                                                                    name='otp' 
                                                                    label="Otp" 
                                                                    value={formilk.values.otp} 
                                                                    onChange={formilk.handleChange}
                                                                    error={formilk.touched.otp && Boolean(formilk.errors.otp)}
                                                                    helperText={formilk.touched.otp && formilk.errors.otp}
                                                                    />
                            <TextField fullWidth 
                                                                    name='fullName' 
                                                                    label="Full Name" 
                                                                    value={formilk.values.fullName} 
                                                                    onChange={formilk.handleChange}
                                                                    error={formilk.touched.fullName && Boolean(formilk.errors.fullName)}
                                                                    helperText={formilk.touched.fullName && formilk.errors.fullName}
                                                                    />
                                                                    </div>}
                                                                    {false && <Button onClick={()=>handleSendOtp()} fullWidth variant='contained' sx={{py:"11px"}}>Send otp</Button>}
                
                                                                    <Button onClick={()=>formilk.handleSubmit()} fullWidth variant='contained' sx={{py:"11px"}}>SIGNUP</Button>
                        </div>
    </div>
  )
}

export default RegisterForm
