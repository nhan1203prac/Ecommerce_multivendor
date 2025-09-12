import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {thunk} from 'redux-thunk'
import { useDispatch, useSelector } from 'react-redux'
import SellerSlice from "./seller/SellerSlice"
import SellerProductSlice from "./seller/SellerProductSlide"
import ProductSlice from "./customer/ProductSlice"
import AuthSlice from "./AuthSlice"
import CartSlice from "./customer/CartSlice"
import OrderSlice from "./customer/OrderSlice"
import WishlishSlice from "./customer/WishlistSlice"
import SellerOrderSlice from "./seller/SellerOrderSlice"
import TransactionSlice from "./seller/TransactionSlide"
import HomeCategory from "./customer/CustomerSlice"
import DealSlice from "./admin/DealSlice"
import AdminSlice from "./admin/AdminSlice"
import ChatSlice from "./customer/ChatbotSlice"
import CouponSlice from "./customer/CouponSlice"
import SellerAuthSlice from "./seller/SellerAuth"
import AdminCouponSlice from "./admin/AdminCouponSlice"
const rootReducer = combineReducers({
    seller:SellerSlice,
    sellerProduct:SellerProductSlice,
    product:ProductSlice,
    auth:AuthSlice,
    cart:CartSlice,
    order:OrderSlice,
    wishlist:WishlishSlice,
    chatbot:ChatSlice,
    coupon:CouponSlice,
    // seller slice
    sellerOrder:SellerOrderSlice,
    transaction:TransactionSlice,
    sellerAuth:SellerAuthSlice,

    // customer homepage
    homeCategory:HomeCategory,
    // admin
    deal:DealSlice,
    admin:AdminSlice,
    adminCoupon:AdminCouponSlice
})

const store = configureStore({
    reducer:rootReducer,
    middleware:(getMiddleWare)=>getMiddleWare()
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof rootReducer>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export  {store}