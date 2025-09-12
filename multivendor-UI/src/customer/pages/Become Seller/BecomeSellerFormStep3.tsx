import { TextField } from '@mui/material'
import React from 'react'

const BecomeSellerFormStep3 = ({formilk}:any) => {
  return (
    <div className='space-y-5'>
        <TextField
          fullWidth
          name="accountNumber"
          label="Account Number"
          value={formilk.values.accountNumber}
          onChange={formilk.handleChange}
          error={formilk.touched.accountNumber && Boolean(formilk.errors.accountNumber)}
          helperText={formilk.touched.accountNumber && formilk.errors.accountNumber}
        />

        <TextField
          fullWidth
          name="accountHolderName"
          label="Account Holder Name"
          value={formilk.values.accountHolderName}
          onChange={formilk.handleChange}
          error={formilk.touched.accountHolderName && Boolean(formilk.errors.accountHolderName)}
          helperText={formilk.touched.accountHolderName && formilk.errors.accountHolderName}
        />

    </div>
  )
}

export default BecomeSellerFormStep3
