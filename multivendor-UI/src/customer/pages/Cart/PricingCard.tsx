import { Divider } from '@mui/material'
import React from 'react'

const PricingCard = ({ cart }: { cart: any }) => {
  const subtotal = cart?.totalMrpPrice || 0;
  const discount = subtotal - (cart?.totalSellingPrice || 0);
  const shipping = subtotal!==0?25:0;
  const total = (cart?.totalSellingPrice || 0) - shipping;

  return (
    <div className='space-y-3 p-5'>
      <div className="flex justify-between items-center">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Discount</span>
        <span>${discount.toFixed(2)}</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="flex justify-between items-center">
        <span>Platform</span>
        <span>Free</span>
      </div>

      <Divider />

      <div className="flex justify-between items-center text-primary-color">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  )
}

export default PricingCard
