import { Box, Button, Modal } from '@mui/material'
import React, { useEffect, useState } from 'react'
import AddressCard from './AddressCard'
import AddressForm from './AddressForm';
import PricingCard from '../Cart/PricingCard';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { fetchUserProfile } from '../../../State/AuthSlice';
import { RadioGroup } from '@mui/material';
import { createOrder } from '../../../State/customer/OrderSlice';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Checkout = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [paymentGateway,setPaymentGateway] = useState("STRIPE") 
  const {cart,auth} = useAppSelector(store=>store)

  const [selectedAddressId, setSelectedAddressId] = useState<string>("0")

  const dispatch = useAppDispatch()
  useEffect(()=>{
    dispatch(fetchUserProfile({jwt:localStorage.getItem("jwt")}))
  },[])

  const handleCheckout = () => {
    const selectedAddress = auth.user.addresses.find(
      (_:any, idx:number) => idx.toString() === selectedAddressId
    )
    console.log("Address chosen:", selectedAddress)
    if(selectedAddress!=null) 
    dispatch(createOrder({address: selectedAddress,jwt:localStorage.getItem("jwt")||"",paymentMethod:paymentGateway}))

  }

  return (
    <>
    <div className='pt-10 px-5 sm:px-10 md:px-44 lg:px-60 min-h-screen'>
      <div className="space-y-5 lg:space-y-0 lg:grid grid-cols-3 lg:gap-9">
        <div className="col-span-2 space-y-5">
          <div className="flex justify-between items-center">
            <h1 className='font-semibold'>Select Address</h1>
            <Button onClick={handleOpen}>Add new Address</Button>
          </div>
          <div className="text-xs font-medium space-y-5">
            <p>Saved Addresses</p>
            <RadioGroup
            // defaultValue={"0"}
              value={selectedAddressId}
              onChange={(e)=>{console.log("address ",e.target.value);setSelectedAddressId(e.target.value)}}
            >
              {auth.user.addresses.map((item:any,index:number)=>(
                <AddressCard key={index} addresses={item} ide={index}/>
              ))}
            </RadioGroup>
          </div>
        </div>
        <div>
          <div className="border rounded-md p-5">
            <h1 className='text-primary-color font-medium pb-5 text-center'>Payment Gateway</h1>
            <img className='w-full h-auto' src="https://images.stripeassets.com/fzn2n1nzq965/K3ReOAHQ6AnjETRznub9X/b33c5613eb9ad0ff3c2908c524f14aa0/social.png?q=80" alt="" />
            <PricingCard cart={cart.cart}/>
            <Button sx={{py:"11px"}} variant='contained' fullWidth onClick={handleCheckout}>
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>

    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <AddressForm />
      </Box>
    </Modal>
    </>
  )
}

export default Checkout
