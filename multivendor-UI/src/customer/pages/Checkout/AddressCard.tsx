import { Radio, FormControlLabel } from '@mui/material'
import React from 'react'

const AddressCard = ({ addresses, ide }: { addresses: any, ide: number }) => {
  return (
    <div className='p-5 rounded-md border flex'>
      <FormControlLabel
        value={ide.toString()}
        control={<Radio />}
        label={
          <div className="space-y-3 pt-3">
            <h1>{addresses.name}</h1>
            <p>{addresses.address}, {addresses.city}, {addresses.state}, {addresses.pinCode}</p>
            <p><strong>Mobile : </strong>{addresses.mobile}</p>
          </div>
        }
      />
    </div>
  )
}

export default AddressCard
