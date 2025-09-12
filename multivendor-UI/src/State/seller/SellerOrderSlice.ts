import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Order, OrderStatus } from "../../types/OrderType";
import { api } from "../../config/Api";

interface SellerOrderState{
    orders:Order[],
    loading:boolean,
    error:string | null
}
const initialState:SellerOrderState = {
    orders:[],
    loading:false,
    error:null
}

export const fetchSellerOrders = createAsyncThunk<Order[],string>("selerOrders/fetchSellerOrders",
    async(jwt,{rejectWithValue})=>{
        try {
            const response = await api.get("/api/seller/orders",{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                }
            })
            console.log("fetch seller order", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data.message||"Failed to fetch wishlist")
        }
    }
)

export const updateOrderStatus = createAsyncThunk<Order,{jwt:string,orderId:number,orderStatus:OrderStatus}>("selerOrders/updateOrderStatus",
    async({jwt,orderId,orderStatus},{rejectWithValue})=>{
        try {
            const response = await api.patch(`/api/seller/orders/${orderId}/status/${orderStatus}`,null,{
                headers:{
                    Authorization:`Bearer ${jwt}}`
                }
            })
            console.log("order updated", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data.message||"Failed to fetch wishlist")
        }
    }
)


export const deleteOrder  = createAsyncThunk<string,{jwt:string,orderId:number}>("selerOrders/deleteOrder",
    async({jwt,orderId},{rejectWithValue})=>{
        try {
            const response = await api.delete(`/api/seller/orders/${orderId}/delete`,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                }
            })
            console.log("order deleted", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data.message||"Failed to fetch wishlist")
        }
    }
)


const sellerOrderSlice = createSlice({
    name:"selerOrders",
    initialState,
    reducers:{
       
    },
    extraReducers:(builder)=>{
        builder
            .addCase(fetchSellerOrders.pending,(state)=>{
                state.loading=true
                state.error = null
            })
            .addCase(fetchSellerOrders.fulfilled,(state,action)=>{
                state.loading=false,
                state.orders = action.payload
            })
            .addCase(fetchSellerOrders.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload as string
            })

        builder
            .addCase(updateOrderStatus.pending,(state)=>{
                state.loading=true
                state.error = null
            })
            .addCase(updateOrderStatus.fulfilled,(state,action)=>{
                state.orders = state.orders.map(order =>
                    order.id === action.payload.id ? action.payload : order
                ); 
                state.loading = false;

            })
            .addCase(updateOrderStatus.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload as string
            })
        builder
            .addCase(deleteOrder.pending,(state)=>{
                state.loading=true
                state.error = null
            })
            .addCase(deleteOrder.fulfilled,(state,action)=>{
                state.orders = state.orders.filter((item)=>item.id !== action.meta.arg.orderId)
                state.loading = false;

            })
            .addCase(deleteOrder.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload as string
            })

        
    }
})

export default sellerOrderSlice.reducer