import { Box, TextField } from '@mui/material'
import React from 'react'

const BecomeSellerFromStep1 = ({formilk}:any) => {
  return (
    <Box>

        <p className='text-xl font-bold text-center pb-9'>Contact Details</p>
        <div className="space-y-9">
            <TextField fullWidth 
                                name='mobile' 
                                label="Mobile" 
                                value={formilk.values.mobile} 
                                onChange={formilk.handleChange}
                                error={formilk.touched.mobile && Boolean(formilk.errors.mobile)}
                                helperText={formilk.touched.mobile && formilk.errors.mobile}
                                />
            <TextField fullWidth 
                                name='gstin' 
                                label="GSTIN" 
                                value={formilk.values.gstin} 
                                onChange={formilk.handleChange}
                                error={formilk.touched.gstin && Boolean(formilk.errors.gstin)}
                                helperText={formilk.touched.gstin && formilk.errors.gstin}
                                />
        </div>
    </Box>
  )
}

export default BecomeSellerFromStep1
