import { Button, ThemeProvider } from '@mui/material'
import React, { useEffect } from 'react'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import Navbar from './customer/components/Navbar/Navbar';
import customTheme from './theme/CustomTheme';
import Home from './customer/pages/Home/Home';
import Product from './customer/pages/Product/Product';
import PageDetail from './customer/pages/Page details/PageDetail';
import Review from './customer/pages/Review/Review';
import Cart from './customer/pages/Cart/Cart';
import Checkout from './customer/pages/Checkout/Checkout';
import Account from './customer/pages/Account/Account';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import BecomSeller from './customer/pages/Become Seller/BecomSeller';
import SellerDashboard from './seller/pages/SellerDashboard/SellerDashboard';
import AdminDashBoard from './admin/Pages/DashBoard/AdminDashBoard';
import { fetchProducts } from './State/fetchProduct';
import { store, useAppDispatch, useAppSelector } from './State/Store';
import { fetchSellerProfile } from './State/seller/SellerSlice';
import Auth from './customer/pages/Auth/Auth';
import { fetchUserProfile } from './State/AuthSlice';
import PaymentSuccess from './customer/pages/Checkout/PaymentSuccess';
import Wishlist from './customer/pages/Wishlist/Wishlist';
import { createHomeCategory } from './State/customer/CustomerSlice';
import { homeCategories } from './data/HomeCategories';
import NotFound from './customer/pages/NotfoundPage/NotFound';
const App = () => {
  const dispatch = useAppDispatch()
  const {auth} = useAppSelector(store=>store)
  const navigate = useNavigate()
  useEffect(()=>{
    dispatch(fetchSellerProfile(localStorage.getItem("jwt") || ""))
    dispatch(fetchUserProfile({jwt:localStorage.getItem("jwt")}))
    dispatch(createHomeCategory(homeCategories))
  },[auth.jwt])

  // useEffect(()=>{
  //   if(seller.profile){
  //     navigate("/seller")
  //   }
  // },[seller.profile])

  // useEffect(()=>{
  //   const loadUser = async()=>{
  //     try {
  //         const user = await dispatch(fetchUserProfile({jwt:auth.jwt || localStorage.getItem("jwt")})).unwrap()
  //         console.log("user info ",user)

  //         if(user.role ==="ROLE_CUSTOMER"){
  //           navigate("/")
  //         }else{
  //           navigate("/admin")
  //         }
  //     } catch (error) {
  //       console.error("Failed to fetch user:", error);
  //     }
  //   }
  //   loadUser()
  // },[auth.jwt])
  const role = localStorage.getItem("role")?.trim()
  console.log("role",role)

  
  return (
 
      <ThemeProvider theme={customTheme}>
        <div className="">
          {(!role || role === "ROLE_CUSTOMER") && <Navbar />}

          {/* <Home/> */}
          {/* <Product/> */}
          {/* <PageDetail/> */}
          {/* <Review/> */}
          {/* <Cart/> */}
          {/* <Checkout/> */}
          {/* <Account/> */}
          <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/login' element={<Auth/>}/>
              <Route path='/products/:category' element={<Product/>}/>
              <Route path='/reviews/:productId' element={<Review/>}/>
              <Route path='/product-details/:categoryId/:name/:productId' element={<PageDetail/>}/>
              <Route path='/cart' element={<Cart/>}/>
              <Route path='/become-seller' element={<BecomSeller/>}/>
              <Route path='/checkout' element={<Checkout/>}/>
              <Route path='/payment-success' element={<PaymentSuccess/>}/>
              <Route path='/wishlist' element={<Wishlist/>}/>
              <Route path='/notfound' element={<NotFound/>}/>
              
              <Route path='/account/*' element={<Account/>}/>
               <Route
                path="/seller/*"
                element={
                  role==="ROLE_SELLER" ? <SellerDashboard /> : <Navigate to="/notfound" replace />
                }
              />
              <Route path='/admin/*' element={role==="ROLE_ADMIN"?<AdminDashBoard/>:<Navigate to="/notfound" replace/>}/>

          </Routes>
        </div>
      </ThemeProvider>
    

  )
}

export default App
