import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Coupon } from "../../types/UserType";
import { api } from "../../config/Api";

export const createCoupon = createAsyncThunk<Coupon,{coupon:any,jwt:string}>("coupon/createCoupon",
    async({coupon,jwt},{rejectWithValue})=>{
        try {
             const response = await  api.post(`/api/coupons/admin/create`,coupon,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
             })
             
             console.log("created coupon ",response.data)
             return response.data 
        } catch (error:any) {
            console.log("Errror ",error)
            return rejectWithValue(error.response.data || "Failed to create coupon")
        }
    }
)

export const fetchCoupon = createAsyncThunk<Coupon[],string>("coupon/getAll",
    async(jwt,{rejectWithValue})=>{
        try {
            const response = await api.get("/api/coupons/admin/all",{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("fetchAllCoupon ",response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data || "Failed to create coupon")
        }
    }
)
export const changeCouponStatus = createAsyncThunk<
  Coupon, 
  { id: number; status: boolean; jwt: string }
>(
  "coupon/changeStatus",
  async ({ id, status, jwt }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/api/coupons/admin/status/${id}/${status}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("Changed coupon status", response.data);
      return response.data;
    } catch (error: any) {
      console.log("Error", error);
      return rejectWithValue(error.response?.data || "Failed to change status");
    }
  }
);

interface CouponState{
    loading:boolean,
    error:null|string,
    coupon:any[]
}
const initialState:CouponState={
    loading:false,
    error:null,
    coupon:[] as string[]
}

const CouponSlice = createSlice({
    name:"coupon",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchCoupon.pending,(state)=>{
                state.loading = true
            })
            .addCase(fetchCoupon.fulfilled,(state,action)=>{
                state.loading = false,
                state.coupon = action.payload
            })
            .addCase(fetchCoupon.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload as string
            })

            .addCase(changeCouponStatus.fulfilled, (state, action) => {
                state.loading = false;
                const updated = action.payload;
                const index = state.coupon.findIndex((c) => c.id === updated.id);
                if (index !== -1) {
                    state.coupon[index] = updated;
                }
                })
                .addCase(changeCouponStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                });
    }
})

export default CouponSlice.reducer