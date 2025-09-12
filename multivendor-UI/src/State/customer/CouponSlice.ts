import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Cart } from "../../types/CartType";
import { api } from "../../config/Api";
import type { CouponState } from "../../types/CouponType";

export const applyCoupon = createAsyncThunk<
  Cart,
  {
    apply: string;
    code: string;
    orderValue: number;
    jwt: string;
  }
>("coupon/applyCoupon", async ({ apply, code, orderValue, jwt }, { rejectWithValue }) => {
  try {
    const response = await api.post(
      "/api/coupons/apply",
      null, 
      {
        params: { apply, code, orderValue },
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      }
    );
    console.log("apply coupon ", response.data);
    return response.data;
  } catch (error: any) {
    console.error("error ", error);
    const errorMessage = error.response?.data?.error || "An unknown error occurred while applying the coupon.";
    return rejectWithValue(errorMessage);
  }
});

const initialState:CouponState = {
    coupons : [],
    cart:null,
    loading:false,
    error:null,
    couponCreated:false,
    couponApplied:false,
}
const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {
    resetCouponState: (state) => {
      state.error = null;
      state.couponApplied = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyCoupon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload; // payload chính là Cart trả về từ API
        state.couponApplied = true;
      })
      .addCase(applyCoupon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.couponApplied = false;
      });
  },
});


export default couponSlice.reducer