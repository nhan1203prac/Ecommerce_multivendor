import { TextField } from '@mui/material'
import React from 'react'

const BecomeSellerFormStep4 = ({formilk}:any) => {
  return (
      <div className='space-y-5'>
          <TextField fullWidth 
                                          name='businessName' 
                                          label="Business Name" 
                                          value={formilk.values.businessName} 
                                          onChange={formilk.handleChange}
                                          error={formilk.touched.businessName && Boolean(formilk.errors.businessName)}
                                          helperText={formilk.touched.businessName && formilk.errors.businessName}
                                          />
          <TextField fullWidth 
                                          name='sellerName' 
                                          label="Seller Name" 
                                          value={formilk.values.sellerName} 
                                          onChange={formilk.handleChange}
                                          error={formilk.touched.sellerName && Boolean(formilk.errors.sellerName)}
                                          helperText={formilk.touched.sellerName && formilk.errors.sellerName}
                                          />

            <TextField fullWidth 
                                          name='email' 
                                          label="Email" 
                                          value={formilk.values.email} 
                                          onChange={formilk.handleChange}
                                          error={formilk.touched.email && Boolean(formilk.errors.email)}
                                          helperText={formilk.touched.email && formilk.errors.email}
                                          />

            <TextField fullWidth 
                                          name='password' 
                                          label="Password" 
                                          value={formilk.values.password} 
                                          onChange={formilk.handleChange}
                                          error={formilk.touched.password && Boolean(formilk.errors.password)}
                                          helperText={formilk.touched.password && formilk.errors.password}
                                          />
      </div>
    )
}

export default BecomeSellerFormStep4
