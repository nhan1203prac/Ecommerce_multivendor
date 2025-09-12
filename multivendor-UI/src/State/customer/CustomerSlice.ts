import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";




export const createHomeCategory = createAsyncThunk<any,any[]>("home/createHomeCategory",
    async(homeCategories,{rejectWithValue})=>{
         try {
                    const response = await  api.post(`/home/categories`,homeCategories)
                    console.log("home categories ",response.data)
                    return response.data
                } catch (error:any) {
                    console.log("Errror ",error)
                    return rejectWithValue(error.response.data)
                }
    }
)


const initialState={
    homePageDate:null as any,
    homeCategories:[] as any[],
    loading:false,
    error:null as string | null
}

const homeSlice = createSlice({
    name:"home",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(createHomeCategory.pending,(state)=>{
                state.loading = true,
                state.error =null
            })
            .addCase(createHomeCategory.fulfilled,(state,action)=>{
                state.loading= false,
                state.homePageDate = action.payload
            })
            .addCase(createHomeCategory.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })
    }
})
export default homeSlice.reducer