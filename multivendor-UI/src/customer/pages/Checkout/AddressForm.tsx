import { Alert, Box, Button, Grid, Snackbar, TextField } from '@mui/material'
import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as Yup from 'yup'
import { useAppDispatch } from '../../../State/Store';
import { createOrder } from '../../../State/customer/OrderSlice';
import type { Address } from '../../../types/UserType';
import { addAddress } from '../../../State/AuthSlice';

const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  mobile: Yup.string()
  .required('PhoneNumber is required')
  .matches(/^(0|\+84)(3|5|7|8|9)\d{8}$/, 'PhoneNumber not valid'),

  pinCode: Yup.string()
  .required('PinCode is required')
  .matches(/^\d{6}$/, 'PinCode have more than 6 degits')
,
  address: Yup.string().required('Address is required'),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
  locality: Yup.string().required('Locality is required')
});
const AddressForm = () => {
    const dispatch = useAppDispatch()
    const [openSnackbar, setOpenSnackbar] = useState(false)
    const formilk = useFormik({
        initialValues:{
            name:'',
            mobile:'',
            pinCode:"",
            address:"",
            city:"",
            state:"",
            locality:""
        },
        validationSchema:validationSchema,
        onSubmit: (values, { resetForm }) => {
      dispatch(addAddress({ jwt: localStorage.getItem("jwt"), address: values }))
      // Nếu muốn tạo order luôn
      // dispatch(createOrder({address: values,jwt:localStorage.getItem("jwt")||"",paymentMethod:paymentGateway}))
      
      resetForm()
      setOpenSnackbar(true) // bật snackbar khi submit thành công
    }
    })
  return (
    <Box sx={{max:"auto"}}>
        <p className='text-xl font-bold text-center pb-5'>Contact Details</p>
        <form onSubmit={formilk.handleSubmit}>
            <Grid container spacing={3}>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='name' 
                    label="Name" 
                    value={formilk.values.name} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.name && Boolean(formilk.errors.name)}
                    helperText={formilk.touched.name && formilk.errors.name}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='mobile' 
                    label="Mobile" 
                    value={formilk.values.mobile} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.mobile && Boolean(formilk.errors.mobile)}
                    helperText={formilk.touched.mobile && formilk.errors.mobile}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='pinCode' 
                    label="Pin Code" 
                    value={formilk.values.pinCode} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.pinCode && Boolean(formilk.errors.pinCode)}
                    helperText={formilk.touched.pinCode && formilk.errors.pinCode}
                    />
                </Grid>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='address' 
                    label="Address" 
                    value={formilk.values.address} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.address && Boolean(formilk.errors.address)}
                    helperText={formilk.touched.address && formilk.errors.address}
                    />
                </Grid>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='locality' 
                    label="Locality" 
                    value={formilk.values.locality} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.locality && Boolean(formilk.errors.locality)}
                    helperText={formilk.touched.locality && formilk.errors.locality}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='city' 
                    label="City" 
                    value={formilk.values.city} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.city && Boolean(formilk.errors.city)}
                    helperText={formilk.touched.city && formilk.errors.city}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='state' 
                    label="State" 
                    value={formilk.values.state} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.state && Boolean(formilk.errors.state)}
                    helperText={formilk.touched.state && formilk.errors.state}
                    />
                </Grid>
                <Grid size={{xs:12}}>
                    <Button fullWidth type='submit' variant='contained' sx={{py:"14px"}}>Add Address</Button>
                </Grid>
            </Grid>
        </form>
        <Snackbar
        open={openSnackbar}
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity="success" variant="filled">
          Address added successfully!
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default AddressForm
