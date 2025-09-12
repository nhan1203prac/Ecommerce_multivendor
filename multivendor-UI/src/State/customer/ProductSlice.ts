import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import type { Product } from "../../types/ProductType";

export const fetchProductById = createAsyncThunk<any,any>("/products/fetchProductById",
    async(productId,{rejectWithValue})=>{
        try {
            const response = await api.get(`/products/${productId}`)
            const data = response.data
            console.log("Data ",data)
            return data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.message)            
        }
    }
)

export const searchProduct = createAsyncThunk("/products/searchProduct",
    async(query,{rejectWithValue})=>{
        try {
            const response = await api.get(`/products/search`,{
                params:{
                    query,
                }
            })
            const data = response.data
            console.log("Search product data ",data)
            return data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.message)            
        }
    }
)


export const fetchALlProducts = createAsyncThunk<any,any>("/products/fetchALlProducts",
    async(params,{rejectWithValue})=>{
        try {
            const response = await api.get("/products",{
                params:{
                    ...params,
                    pageNumber:params.pageNumber || 0
                }
            })
            const data = response.data
            console.log("All product data ",data)
            return data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.message)            
        }
    }
)

interface ProductState{
    product:Product | null,
    products:Product[],
    totalPages:number,
    loading:boolean,
    error:any,
    searchProduct:Product[]
}

const initialState:ProductState = {
    product:null,
    products:[],
    totalPages:1,
    loading:false,
    error:null,
    searchProduct:[]
}

const  productSlice = createSlice({
    name:"products",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchProductById.pending,(state)=>{
                state.loading=true
            })
            .addCase(fetchProductById.fulfilled,(state,action)=>{
                state.loading=false,
                state.product = action.payload
            })
            .addCase(fetchProductById.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload
            })

        builder
            .addCase(fetchALlProducts.pending,(state)=>{
                state.loading=true
            })
            .addCase(fetchALlProducts.fulfilled,(state,action)=>{
                state.loading=false,
                state.products = action.payload.content
            })
            .addCase(fetchALlProducts.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload
            })

         builder
            .addCase(searchProduct.pending,(state)=>{
                state.loading=true
            })
            .addCase(searchProduct.fulfilled,(state,action)=>{
                state.loading=false,
                state.searchProduct = action.payload
            })
            .addCase(searchProduct.rejected,(state,action)=>{
                state.loading=false,
                state.error = action.payload
            })
    }
})

export default productSlice.reducer