import { useFormik } from 'formik'
import React, { useState } from 'react'
import {Dayjs} from 'dayjs'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Alert, Box, Button, Grid, Snackbar, TextField } from '@mui/material';
import { useAppDispatch } from '../../../State/Store';
import { createCoupon } from '../../../State/admin/AdminCouponSlice';
interface CouponFormValues{
  code:string,
  discountPercentage:number,
  validityStartDate:Dayjs | null,
  validityEndDate:Dayjs|null,
  minimumOrderValue:number,
}
const AddNewCouponForm = () => {
  const dispatch = useAppDispatch()
  const [snackbar, setSnackbar] = useState<{ open: boolean, message: string, severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success"
  })


  const formik = useFormik<CouponFormValues>({
    initialValues:{
      code:"",
      discountPercentage:0,
      validityStartDate:null,
      validityEndDate:null,
      minimumOrderValue:0,

    },
    onSubmit:async(values)=>{
      
      const formatedValue = {
        ...values,
        validityStartDate:values.validityStartDate?.toISOString(),
        validityEndDate:values.validityEndDate?.toISOString()
      }
      try {
        const res = await dispatch(createCoupon({
          coupon: formatedValue,
          jwt: localStorage.getItem("jwt") || ""
        })).unwrap()
        console.log("Form submitted ", res)
        setSnackbar({ open: true, message: "Coupon created successfully!", severity: "success" })
      } catch (err: any) {
        console.error("Create coupon failed", err)
        setSnackbar({ open: true, message: err.message || "Failed to create coupon", severity: "error" })
      }
    }
  })
  return (
    <div>
        <h1 className='text-2xl font-bold text-primary-color pb-5 text-center'>Create New Coupon</h1>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box component={"form"} onSubmit={formik.handleSubmit} sx={{mt:3}}>
                <Grid container spacing={2}>
                    <Grid size={{xs:12, sm:6}}>
                        <TextField fullWidth 
                                            name='code' 
                                            label="Coupon Code" 
                                            value={formik.values.code} 
                                            onChange={formik.handleChange}
                                            error={formik.touched.code && Boolean(formik.errors.code)}
                                            helperText={formik.touched.code && formik.errors.code}
                                            />
                    </Grid>
                    <Grid size={{xs:12, sm:6}}>
                        <TextField fullWidth 
                                            name='discountPercentage' 
                                            label="Discount Percentage" 
                                            value={formik.values.discountPercentage} 
                                            onChange={formik.handleChange}
                                            error={formik.touched.discountPercentage && Boolean(formik.errors.discountPercentage)}
                                            helperText={formik.touched.discountPercentage && formik.errors.discountPercentage}
                                            />
                    </Grid>
                    <Grid size={{xs:12, sm:6}}>
                        <DatePicker
                        sx={{ width: "100%" }}
                        label="Validity Start Date"
                        value={formik.values.validityStartDate}
                        onChange={(date) => formik.setFieldValue("validityStartDate", date)}
                      />
                    </Grid>

                    <Grid size={{xs:12, sm:6}}>
                        <DatePicker
                        sx={{ width: "100%" }}
                        label="Validity End Date"
                        value={formik.values.validityEndDate}
                        onChange={(date) => formik.setFieldValue("validityEndDate", date)}
                      />
                    </Grid>
                    <Grid size={{xs:12, sm:6}}>
                        <TextField fullWidth 
                                            name='minimumOrderValue' 
                                            label="Minimum Order Value" 
                                            value={formik.values.minimumOrderValue} 
                                            onChange={formik.handleChange}
                                            error={formik.touched.minimumOrderValue && Boolean(formik.errors.minimumOrderValue)}
                                            helperText={formik.touched.minimumOrderValue && formik.errors.minimumOrderValue}
                                            />
                    </Grid>
                    <Grid size={{xs:12}}>
                        <Button onClick={()=>formik.handleSubmit()} variant='contained' fullWidth sx={{py:".8rem"}}>Create Coupon</Button>
                    </Grid>
                </Grid>
            </Box>
        </LocalizationProvider>
        <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ width: '100%' }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  )
}

export default AddNewCouponForm
