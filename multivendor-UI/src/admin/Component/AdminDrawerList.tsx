import React from 'react'
import DraweList from '../../Component/DraweList'
import { AccountBox, Add, Category, ElectricBolt, IntegrationInstructions, LocalOffer } from '@mui/icons-material'
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
const menu = [
   {
    name:"DashBoard",
    path:"/admin",
    icon:<DashboardIcon className='text-primary-color'/>,
    activeIcon:<DashboardIcon className='text-white'/>
  },
   {
    name:"Coupons",
    path:"/admin/coupon",
    icon:<IntegrationInstructions className='text-primary-color'/>,
    activeIcon:<IntegrationInstructions className='text-white'/>
  },
   {
    name:"Add New Coupon",
    path:"/admin/add-coupon",
    icon:<Add className='text-primary-color'/>,
    activeIcon:<Add className='text-white'/>
  },
  {
    name:"Home Page",
    path:"/admin/home-grid",
    icon:<HomeIcon className='text-primary-color'/>,
    activeIcon:<HomeIcon className='text-white'/>
  },
  {
    name:"Electronics Category",
    path:"/admin/electronics-category",
    icon:<ElectricBolt className='text-primary-color'/>,
    activeIcon:<ElectricBolt className='text-white'/>
  },
  {
    name:"Shop By Category",
    path:"/admin/shop-by-category",
    icon:<Category className='text-primary-color'/>,
    activeIcon:<Category className='text-white'/>
  },
  {
    name:"Deals",
    path:"/admin/deals",
    icon:<LocalOffer className='text-primary-color'/>,
    activeIcon:<LocalOffer className='text-white'/>
  },
]
const menu2 = [
  {
    name:"Account",
    path:"/admin/account",
    icon:<AccountBox className='text-primary-color'/>,
    activeIcon:<AccountBox className='text-white'/>
  },
   {
    name:"Logout",
    path:"/",
    icon:<LogoutIcon className='text-primary-color'/>,
    activeIcon:<LogoutIcon className='text-white'/>
  }
]
const AdminDrawerList = ({toggleDrawer}:any) => {
  return (
    <div>
        <DraweList menu={menu} menu2={menu2} toggleDrawer={toggleDrawer}/>
    </div>
  )
}

export default AdminDrawerList
