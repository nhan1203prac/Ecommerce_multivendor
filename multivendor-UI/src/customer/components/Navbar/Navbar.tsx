import { Avatar, Box, Button, IconButton, useMediaQuery, useTheme } from '@mui/material'
import React, { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { AddShoppingCart, FavoriteBorder, Storefront } from '@mui/icons-material';
import CategorySheet from './CategorySheet';
import { mainCategory } from '../../../data/category/mainCategory';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../../State/Store';
// import AccountCircleIcon from '@mui/icons-material/AccountCircle';
const Navbar = () => {
    const theme = useTheme()
    const isLarge = useMediaQuery(theme.breakpoints.up("lg"))

    const [selectedCategory,setSelectedCategory] = useState("men")
    const [showCategorySheet,setShowCategorySheet] = useState(false)

    const {auth,seller} = useAppSelector(store=>store)
    const navigate = useNavigate()
  return (
    <div>
        <Box className="sticky top-0 left:0 right-0 bg-white" sx={{zIndex:2}}>
            <div className="flex justify-between items-center px-5 lg:px-20 h-[70px] border-b">
                <div className="flex items-center gap-9">
                    <div className="flex items-center gap-2">
                        {
                            !isLarge && <IconButton>
                            <MenuIcon/>
                        </IconButton>
                        }
                        <h1 onClick={()=>navigate("/")} className='logo cursor-pointer text-lg md:text-2xl text-primary-color '>Multivendor</h1>
                    </div>
                    <ul className='flex items-center font-medium text-gray-800'>
                        {mainCategory.map((item)=>
                        <li onMouseLeave={()=>setShowCategorySheet(false)} onMouseEnter={()=>{
                            setShowCategorySheet(true)
                            setSelectedCategory(item.categoryId)
                        }}
                        className='mainCategory  hover:text-primary-color hover:border-b-2 h-[70px] px-4 
                        border-primary-color flex items-center flex items-center'>
                            {item.name}
                            </li>)
                        }
                    </ul>
                </div>
                <div className="flex gap-1 lg:gap-6 items-center">
                    <IconButton>
                        <SearchIcon/>
                    </IconButton>
                    {
                        auth.user || seller.profile ? (
                            <Button 
                                onClick={() => navigate("/account/orders")} 
                                className='flex items-center gap-2'
                            >
                                <Avatar 
                                    sx={{ height: 29, width: 29 }} 
                                    src={auth.user?.avatar || seller.profile?.avatar || "https://via.placeholder.com/150"} 
                                />
                                <h1 className='font-semibold hidden lg:block'>
                                    {auth.user?.fullName || seller.profile?.sellerName}
                                </h1>
                            </Button>
                        ) : (
                            <Button onClick={() => navigate("/login")} variant='contained'>
                                Login
                            </Button>
                        )
                    }

                    <IconButton onClick={()=>navigate("/wishlist")}>
                        <FavoriteBorder sx={{fontSize:29}}/>
                    </IconButton>
                    <IconButton onClick={()=>navigate("/cart")}>
                        <AddShoppingCart sx={{fontSize:29}} className='text-gray-700'/>
                    </IconButton>

                    {
                        isLarge && <Button onClick={()=>navigate("/become-seller")} variant='outlined' startIcon={<Storefront/>}>
                        Become Seller
                    </Button>
                    }
                </div>
            </div>
            {showCategorySheet && <div onMouseLeave={()=>setShowCategorySheet(false)} onMouseEnter={()=>setShowCategorySheet(true)}
             className="categorySheet absolute top-[4.41rem] left-20 right-20 border ">
                <CategorySheet selectedCategory={selectedCategory} setShowSheet = {showCategorySheet} />
            </div>}
        </Box>
    </div>
  )
}

export default Navbar
