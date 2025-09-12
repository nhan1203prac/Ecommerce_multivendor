import { Delete } from '@mui/icons-material'
import { Avatar, Box, Grid, IconButton, Rating } from '@mui/material'
import { red } from '@mui/material/colors'
import React from 'react'

const ReviewCard = () => {
  return (
    <div className='flex justify-between '>
        <Grid container spacing={10} >
            <Grid size={{xs:1}}>
                <Box>
                    <Avatar className='text-white' sx={{width:56,height:56, bgcolor:"#9155FD"}}>
                        N
                    </Avatar>
                </Box>
            </Grid>
            <Grid size={{xs:9}}>
                <div className="space-x-2">
                    <div className="">
                        <p className='font-semibold text-lg'>nhan</p>
                        <p className='opacity-70'>2025-07-28T08:30:00</p>
                    </div>
                </div>
                <Rating readOnly value={4} precision={1}/>
                <p>value for money product, great product</p>
                <div className="">
                    <img className='w-24 h-24 object-cover' src="https://m.media-amazon.com/images/I/81SIfJkBVTL._AC_UF480,600_SR480,600_.jpg" alt="" />
                </div>
            </Grid>
            
        </Grid>
        <div className="">
            <IconButton>
                <Delete sx={{color:red[700]}}/>
            </IconButton>
        </div>
    </div>
  )
}

export default ReviewCard
