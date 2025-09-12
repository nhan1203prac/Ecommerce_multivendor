import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api } from "../../config/Api"
import type { Cart, CartItem } from "../../types/CartType"
import CardItem from "../../customer/pages/Cart/CardItem"
import { sumCartItemMrpPrice, sumCartItemSellingPrice } from "../../Ultil/sumCartItemMrpPrice"
import { applyCoupon } from "./CouponSlice"

interface cartState{
    cart:Cart | null,
    loading:boolean,
    error:string | null
}
const initialState:cartState = {
    cart:null,
    loading:false,
    error:null as string | null
}

export const fetchUserCart = createAsyncThunk("/cart/fetchUserCart",
    async(jwt:string | null,{rejectWithValue})=>{
        try {
            const response = await api.get("/api/cart",{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })  
            console.log("user cart", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue("Failed to fetch user cart ")
        }
    }
)

interface AddItemRequest{
    productId:number | undefined,
    size:string,
    quantity:number
}

interface AddItemToCartPayload {
    jwt: string | null;
    request: AddItemRequest;
}
export const addItemToCart = createAsyncThunk("/cart/addItemToCart",
    async({jwt,request}:AddItemToCartPayload,{rejectWithValue})=>{
        try {
            const response = await api.put("/api/cart/add",request,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("added cart", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue("Failed to add item to cart ")
        }
    }
)



export const deleteCartItem = createAsyncThunk<any,{jwt:string|null,cartItemId:number}>("/cart/deleteCartItem",
    async({jwt,cartItemId},{rejectWithValue})=>{
        try {
            const response = await api.delete(`/api/cart/item/${cartItemId}`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            return response.data
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to add item to cart ")
        }
    }
)


export const updateCartItem = createAsyncThunk<any,{jwt:string|null,cartItemId:number,cartItem:any}>("/cart/updateCartItem",
    async({jwt,cartItemId,cartItem},{rejectWithValue})=>{
        try {
            const response = await api.put(`/api/cart/item/${cartItemId}`,cartItem,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("update Cart ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to update item")
        }
    }
)

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchUserCart.pending,(state)=>{
                state.loading=true,
                state.error = null
            })  
            .addCase(fetchUserCart.fulfilled,(state,action)=>{
                state.cart = action.payload,
                state.loading = false
            })
            .addCase(fetchUserCart.rejected,(state,action)=>{
                state.loading =false,
                state.error = action.error.message as string | null || 'Something went wrong';
            })

        builder 
            .addCase(addItemToCart.pending,(state)=>{
                state.loading = true
            })
            .addCase(addItemToCart.fulfilled,(state,action)=>{
                if(state.cart){
                    state.cart.cartItems.push(action.payload)
                }
                state.loading = false
            })
            .addCase(addItemToCart.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.error.message as string | null
            })
        builder
            .addCase(deleteCartItem.pending,(state)=>{
                state.loading = true,
                state.error = null
            })
            .addCase(deleteCartItem.fulfilled,(state,action)=>{
                if(state.cart){
                    state.cart.cartItems = state.cart.cartItems.filter((item:CartItem)=>
                        item.id!=action.payload.id
                    )
                    const mrpPrice = sumCartItemMrpPrice(state.cart?.cartItems || [])
                    const sellingPrice = sumCartItemSellingPrice(state.cart?.cartItems || [])
                    state.cart.totalMrpPrice = mrpPrice
                    state.cart.totalSellingPrice = sellingPrice
                }
                state.loading = false
            })
        builder
            .addCase(updateCartItem.pending,(state)=>{
                state.loading = false,
                state.error = null
            })
            .addCase(updateCartItem.fulfilled,(state,action)=>{
                if(state.cart){
                    const index = state.cart.cartItems.findIndex((item:CartItem)=>item.id === action.payload.id)
                    if(index !== -1){
                        const newCartItems = [...state.cart.cartItems]
                        newCartItems[index] = action.payload
                        state.cart.cartItems = newCartItems

                       
                    }
                        const mrpPrice = sumCartItemMrpPrice(state.cart?.cartItems || [])
                        const sellingPrice = sumCartItemSellingPrice(state.cart?.cartItems || [])
                        state.cart.totalMrpPrice = mrpPrice
                        state.cart.totalSellingPrice = sellingPrice

                }
                state.loading = false
            })
            .addCase(updateCartItem.rejected,(state,action)=>{
                state.loading = false
                state.error = action.payload as string
            })

        builder
            .addCase(applyCoupon.fulfilled,(state,action)=>{
                state.loading = false,
                state.cart = action.payload
            })
        
    }
})

export default cartSlice.reducer