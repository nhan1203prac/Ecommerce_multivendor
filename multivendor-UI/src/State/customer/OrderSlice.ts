import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Order, OrderItem, OrderState } from "../../types/OrderType";
import { api } from "../../config/Api";
import type { Address } from "../../types/UserType";




export const fetchUserOrderHistory = createAsyncThunk<Order[],string>("/order/fetchUserOrderHistory",
    async(jwt,{rejectWithValue})=>{
        try {
            const response = await api.get(`/api/orders/user`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("order history fetched ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to fetch history order")
        }
    }
)

export const fetchOrderById = createAsyncThunk<Order,{orderId:number,jwt:string}>("/order/fetchOrderById",
    async({jwt,orderId},{rejectWithValue})=>{
        try {
            const response = await api.get(`/api/orders/${orderId}`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("order history fetched ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to fetch history order")
        }
    }
)

export const createOrder = createAsyncThunk<any,{address:any,jwt:string, paymentMethod:string}>("/order/createOrder",
    async({address,jwt,paymentMethod},{rejectWithValue})=>{
        try {
            const response = await api.post(`/api/orders`,address,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                },
                params:{paymentMethod:paymentMethod}
            })
            console.log("order created ",response.data)
            if(response.data.payment_link_url){
                window.location.href=response.data.payment_link_url
            }
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to create order")
        }
    }
)

export const fetchOrderItemById = createAsyncThunk<OrderItem,{orderItemId:number,jwt:string}>("/order/fetchOrderItemById",
    async({orderItemId,jwt},{rejectWithValue})=>{
        try {
            const response = await api.get(`/api/orders/item/${orderItemId}`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            
            })
            console.log("order item fetched ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to fetch order item")
        }
    }
)


export const paymentSuccess = createAsyncThunk<any,{paymentId:string,jwt:string,paymentOrderId:string}>("/order/paymentSuccess",
    async({paymentId,jwt,paymentOrderId},{rejectWithValue})=>{
        try {
            const response = await api.get(`/api/payment/${paymentOrderId}`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                },
                params:{paymentId}
            
            })
            console.log("payment success ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to fetch order item")
        }
    }
)


export const cancelOrder = createAsyncThunk<any,{paymentId:string,jwt:string,paymentLinkId:string}>("/order/cancelOrder",
    async(orderId,{rejectWithValue})=>{
        try {
            const response = await api.put(`/api/orders/${orderId}/cancel`,{},{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                },
                
            
            })
            console.log("cancel order ",response.data)
            return response.data
            
        } catch (error:any) {
            console.log("error ",error.response)
            return rejectWithValue(error.response.data.message || "Failed to fetch order item")
        }
    }
)
const initialState:OrderState = {
        orders:[],
        orderItem:null,
        currentOrder:null,
        paymentOrder : null,
        loading:false,
        error:null,
        orderCanceled:false
}

const orderSlice = createSlice({
    name:"order",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchUserOrderHistory.pending,(state)=>{
                state.loading = true,
                state.error =null,
                state.orderCanceled = false
            })
            .addCase(fetchUserOrderHistory.fulfilled,(state,action)=>{
                state.orders = action.payload,
                state.loading =false
            })
            .addCase(fetchUserOrderHistory.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.error.message as string | null || 'Something went wrong'
            })

        builder
            .addCase(fetchOrderById.pending,(state)=>{
                state.loading = true
                state.error = null
            })    
            .addCase(fetchOrderById.fulfilled,(state,action)=>{
                state.currentOrder = action.payload,
                state.loading = false
            })
            .addCase(fetchOrderById.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

        builder
            .addCase(createOrder.pending,(state)=>{
                state.loading = false,
                state.error = null
            })
            .addCase(createOrder.fulfilled,(state,action)=>{
                state.paymentOrder = action.payload,
                state.loading = false
            })
            .addCase(createOrder.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

        builder
            .addCase(fetchOrderItemById.pending,(state)=>{
                    state.loading = true,
                    state.error = null
            })
            .addCase(fetchOrderItemById.fulfilled,(state,action)=>{
                state.loading = false,
                state.orderItem = action.payload
            })
            .addCase(fetchOrderItemById.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

        builder
            .addCase(paymentSuccess.pending,(state)=>{
                state.loading = true,
                state.error = null
            })
            .addCase(paymentSuccess.fulfilled,(state,action)=>{
                state.loading = false,
                console.log("Payment successfull ",action.payload)
            })
            .addCase(paymentSuccess.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

        builder
            .addCase(cancelOrder.pending,(state)=>{
                state.loading = true,
                state.error = null,
                state.orderCanceled = false
            })
            .addCase(cancelOrder.fulfilled,(state,action)=>{
                state.loading = false,
                state.orderCanceled = true,
                state.currentOrder = action.payload
                state.orders = state.orders.map((item)=>item.id === action.payload.id?action.payload:item)
            })
            .addCase(cancelOrder.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })
            

        
    }
})

export default orderSlice.reducer