import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";

export const sellerLogin = createAsyncThunk<any,any>("/sellers/login",
    async(loginRequest,{rejectWithValue})=>{
        try {
            const response = await api.post("/sellers/login",
                loginRequest
            )

            const { jwt, role } = response.data;

            localStorage.setItem("jwt", jwt);
            localStorage.setItem("role", role);

            return { jwt, role };
        } catch (error) {
            console.log("error ",error)   
        }
    }
)

interface SellerState {
  user: any | null;
  jwt: string | null;
  role: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: SellerState = {
  user: null,
  jwt: localStorage.getItem("jwt") || null,
  role: localStorage.getItem("role") || null,
  loading: false,
  error: null,
};

const sellerSlice = createSlice({
  name: "seller",
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(sellerLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sellerLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.jwt = action.payload.jwt;
        state.role = action.payload.role;
        state.user = { role: action.payload.role }; 
      })
      .addCase(sellerLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Login failed";
      });
  },
});

export default sellerSlice.reducer