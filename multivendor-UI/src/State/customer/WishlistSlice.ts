import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { WishlistState } from "../../types/WishlistType";
import { api } from "../../config/Api";

const initialState:WishlistState={
    wishlist:null,
    loading:false,
    error:null
}

export const getWishlistByUserId = createAsyncThunk("wishlist/getWishlistByUserId",
    async(_,{rejectWithValue})=>{
        try {
            const response = await api.get("/api/wishlish",{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                }
            })
            console.log("wishlistFetch", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data.message||"Failed to fetch wishlist")
        }
    }
)


export const addProductToWishlist = createAsyncThunk("wishlist/addProductToWishlist",
    async({productId}:{productId:number},{rejectWithValue})=>{
        try {
            const response = await api.post(`/api/wishlish/add-product/${productId}`,{},{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                }
            })
            console.log("add product", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data.message||"Failed to add to wishlist")
        }
    }
)

const  wishlistSlice = createSlice({
    name:"wishlish",
    initialState,
    reducers:{
        resetWishlistState:(state)=>{
            state.loading = false,
            state.error=null,
            state.wishlist=null
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(getWishlistByUserId.pending,(state)=>{
                state.loading=true
                state.error = null
            })
            .addCase(getWishlistByUserId.fulfilled,(state,action)=>{
                state.loading=false,
                state.wishlist = action.payload
            })
            .addCase(getWishlistByUserId.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload as string
            })

        builder
            .addCase(addProductToWishlist.pending,(state)=>{
                state.loading=true
                state.error = null
            })
            .addCase(addProductToWishlist.fulfilled,(state,action)=>{
                state.loading=false,
                state.wishlist = action.payload
            })
            .addCase(addProductToWishlist.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload as string
            })

        
    }
})

export default wishlistSlice.reducer