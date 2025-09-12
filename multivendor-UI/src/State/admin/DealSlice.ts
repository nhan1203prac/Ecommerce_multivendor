import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api } from "../../config/Api"

const initialState= {
    deals:[] as any[],
    loading:false,
    error:null as string | null,
    dealCreated:false,
    dealUpdated:false
}

export const createDeal = createAsyncThunk("deals/createDeal",
    async(deal:any,{rejectWithValue})=>{
        try {
                     const response = await  api.post(`/api/deals`,deal,{
                        headers:{
                            Authorization:`Bearer ${localStorage.getItem("jwt")}`
                        }
                     })
                     
                     console.log("created deal ",response.data)
                     return response.data 
                } catch (error:any) {
                    console.log("Errror ",error)
                    return rejectWithValue(error.response.data)
                }
    }
)

export const getAllDeal = createAsyncThunk("deals/getAllDeal",
    async(_,{rejectWithValue})=>{
        try {
                     const response = await  api.get(`/api/deals`,{
                        headers:{
                            Authorization:`Bearer ${localStorage.getItem("jwt")}`
                        }
                     })
                     
                     console.log("get all deal ",response.data)
                     return response.data 
                } catch (error:any) {
                    console.log("Errror ",error)
                    return rejectWithValue(error.response.data)
                }
    }
)

export const deleteDeal = createAsyncThunk("deals/deleteDeal",
    async(id:number,{rejectWithValue})=>{
        try {
                     const response = await  api.delete(`/api/deals/${id}`,{
                        headers:{
                            Authorization:`Bearer ${localStorage.getItem("jwt")}`
                        }
                     })
                     
                     console.log("delete deal ",response.data)
                     return response.data 
                } catch (error:any) {
                    console.log("Errror ",error)
                    return rejectWithValue(error.response.data)
                }
    }
)


const dealSlice = createSlice({
    name:"deals",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(createDeal.pending,(state)=>{
                state.loading = true,
                state.error =null,
                state.dealCreated = false
            })
            .addCase(createDeal.fulfilled,(state,action:any)=>{
                state.loading =false
                state.deals.push(action.payload)
                state.dealCreated=true
            })
            .addCase(createDeal.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })
        builder
            .addCase(deleteDeal.pending,(state)=>{
                state.loading = true,
                state.error =null
            })
            .addCase(deleteDeal.fulfilled,(state,action:any)=>{
                state.loading =false
                state.deals.push(action.payload)
                state.dealCreated=true
            })
            .addCase(deleteDeal.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })
        
        builder
            .addCase(getAllDeal.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getAllDeal.fulfilled, (state, action: any) => {
                state.loading = false
                state.deals = action.payload   
            })
            .addCase(getAllDeal.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })

       
            

        
    }
})

export default dealSlice.reducer