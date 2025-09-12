import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";


export const updateHomeCategory = createAsyncThunk<any,{id:number,data:any}>("homeCategory/updateCategory",
    async({id,data},{rejectWithValue})=>{
        try {
            const response = await  api.patch(`/admin/home-category/${id}`,data,{
                headers:{
                    Authorization:`Bearer ${localStorage.getItem("jwt")}`
                }
            })
            console.log("updated category ",response)
            return response.data
        } catch (error:any) {
            console.log("Errror ",error)
            return rejectWithValue(error.response.data)
        }
    }
)


export const fetchHomeCategories = createAsyncThunk("homeCategory/fetchHomeCategories",
    async(_,{rejectWithValue})=>{
        try {
            const response = await  api.get(`/admin/home-category`)
            console.log("categoríe ",response.data)
            return response.data
        } catch (error:any) {
            console.log("Errror ",error)
            return rejectWithValue(error.response.data.message)
        }
    }
)

const initialState={
    categories:[] as any[],
    loading:false,
    error:null as string | null,
    categoryUpdated:false
}


const homeCategorySlice = createSlice({
    name:"homeCategory",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(updateHomeCategory.pending,(state)=>{
                state.loading = true,
                state.error =null,
                state.categoryUpdated = false
            })
            .addCase(updateHomeCategory.fulfilled,(state,action)=>{
                state.loading =false
                state.categoryUpdated = true
                const index  = state.categories.findIndex((category)=>category.id === action.payload.id)
                if(index!==-1){
                    state.categories[index]  = action.payload
                }else{
                    state.categories.push(action.payload)
                }
            })
            .addCase(updateHomeCategory.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })
        builder
            .addCase(fetchHomeCategories.pending,(state)=>{
                state.loading = true,
                state.error =null
                state.categoryUpdated = false
            })
            .addCase(fetchHomeCategories.fulfilled,(state,action:any)=>{
                state.loading =false
                state.categories = action.payload
            })
            .addCase(fetchHomeCategories.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

       
            

        
    }
})

export default homeCategorySlice.reducer