import React, { useRef, useState } from 'react'
import ElectricCategory from './ElectricCategory/ElectricCategory'
import CategoryGrid from './CategoryGrid/CategoryGrid'
import Deal from './Deals/Deal'
import ShopByCategory from './ShopByCategory/ShopByCategory'
import { Button, Drawer, IconButton, Paper, TextField } from '@mui/material'
import { Storefront } from '@mui/icons-material'
import ChatBubbleIcon from '@mui/icons-material/ChatBubble'
import { teal } from '@mui/material/colors'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import ChatbotForm from '../../components/Chatbot/ChatbotForm'

const Home = () => {
  const [open, setOpen] = useState(false)
  const dispatch = useAppDispatch()
 

  return (
    <>
      <div className='space-y-5 lg:space-y-10 relative pb-20'>
        <ElectricCategory />
        <CategoryGrid />

        <div className="pt-10">
          <h1 className='text-lg lg:text-4xl font-bold text-primary-color pb-5 lg:pb-20 text-center'>
            TODAY'S DEAL
          </h1>
          <Deal />
        </div>

        <section className="pt-10">
          <h1 className='text-lg lg:text-4xl font-bold text-primary-color pb-5 lg:pb-20 text-center'>
            SHOP BY CATEGORY
          </h1>
          <ShopByCategory />
        </section>

        <section className='lg:px-20 relative h-[200px] lg:h-[450px] object-cover'>
          <img className='w-full h-full' src="https://anuna.com/images/NewFolder/Become%20A%20Seller%20-%20Anuna.png?1604649915954" alt="" />
          <div className="absolute top-1/3 left-4 lg:left-[15rem] transform-translate-y-1/2 
                font-semibold lg:text-4xl space-y-1">
            <h1>Sell your Product</h1>
            <p>With</p>
            <p className='logo text-primary-color'>Multivendor</p>
            <div className="pt-2 flex justify-center">
              <Button startIcon={<Storefront />} variant='contained' size='large'>
                Become Seller
              </Button>
            </div>
          </div>
        </section>

        {/* Chat bubble + Drawer */}
        <section>
           <IconButton
        onClick={() => setOpen(!open)}
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          bgcolor: "white",
          boxShadow: 3,
          "&:hover": { bgcolor: teal[50] },
        }}
      >
        <ChatBubbleIcon sx={{ color: teal[600], fontSize: 40 }} />
      </IconButton>

      {/* Khung chat */}
      {open && (
        <ChatbotForm setOpen={setOpen} item={null}/>
      )}
        </section>
      </div>
    </>
  )
}

export default Home
