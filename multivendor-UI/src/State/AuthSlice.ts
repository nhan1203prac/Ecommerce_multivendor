import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../config/Api";


export const sendLoginSignupOtp = createAsyncThunk("/auth/sendLoginSignupOtp",
    async(email:string,{rejectWithValue})=>{
        try {
            const response = await api.post("/auth/sent/login-signup-otp",{
                email
            })
            console.log("login otp ",response)
        } catch (error) {
            console.log("error ",error)   
        }
    }
)

export const signin = createAsyncThunk<any,any>(
  "/auth/signin",
  async (loginRequest, { rejectWithValue }) => {
    try {
      const response = await api.post("/auth/signin", loginRequest);
      console.log("login ", response.data);

      const { jwt, role } = response.data;

      localStorage.setItem("jwt", jwt);
      localStorage.setItem("role", role);

      return { jwt, role };
    } catch (error) {
      console.log("error ", error);
      return rejectWithValue(error);
    }
  }
);


export const signup = createAsyncThunk<any,any>("/auth/signup",
    async(signupRequest,{rejectWithValue})=>{
        try {
            const response = await api.post("/auth/signup",
                signupRequest
            )
            console.log("create account ",response.data)
            localStorage.setItem("jwt",response.data.jwt)
            return response.data.jwt
        } catch (error) {
            console.log("error ",error)   
        }
    }
)

export const fetchUserProfile = createAsyncThunk<any,any>("/auth/fetchUserProfile",
    async({jwt},{rejectWithValue})=>{
        try {
            const response = await api.get("/users/profile",
                {
                    headers:{
                        Authorization:`Bearer ${jwt}`
                    }
                }   
            )
            console.log("fetch account ",response.data)
            return response.data
            // localStorage.setItem("jwt",response.data.jwt)
        } catch (error) {
            console.log("error ",error)   
        }
    }
)

export const addAddress = createAsyncThunk<any,any>("/auth/addAddress",
    async({jwt,address},{rejectWithValue})=>{
        try {
            const response = await api.post("/users/add/address",address,
                {
                    headers:{
                        Authorization:`Bearer ${jwt}`
                    }
                }   
            )
            console.log("add address ",response.data)
            return response.data
            // localStorage.setItem("jwt",response.data.jwt)
        } catch (error) {
            console.log("error ",error)   
        }
    }
)
export const logout = createAsyncThunk<any,any>("/auth/logout",
    async(navigate,{rejectWithValue})=>{
        try {
            
            localStorage.clear()
            console.log("logout success")
            navigate("/")
        } catch (error) {
            console.log("error ",error)   
        }
    }
)

interface AuthState {
    jwt:string | null,
    otpSent:boolean,
    isLoggedIn:boolean,
    user:any | null,
    loading:boolean
}
const initialState:AuthState = {
    jwt:null,
    otpSent:false,
    isLoggedIn:false,
    user:null,
    loading:false
}
const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{

        builder
            .addCase(sendLoginSignupOtp.pending,(state,action)=>{
                state.loading = true
            })
            .addCase(sendLoginSignupOtp.fulfilled,(state,action)=>{
                state.otpSent = true
                state.loading = false
            })
            .addCase(sendLoginSignupOtp.rejected,(state,action)=>{
                state.loading = false
            })

        builder
            .addCase(addAddress.pending,(state,action)=>{
                state.loading = true
                
            })
            .addCase(addAddress.fulfilled,(state,action)=>{
                state.user = action.payload
                state.loading = false
            })
            .addCase(addAddress.rejected,(state,action)=>{
                state.loading = false
            })
        builder
            .addCase(signin.fulfilled,(state,action)=>{
                state.jwt = action.payload
                state.isLoggedIn=true
            })
        builder
            .addCase(signup.fulfilled,(state,action)=>{
                state.jwt = action.payload.jwt
                state.isLoggedIn=true
            })
        builder
            .addCase(fetchUserProfile.fulfilled,(state,action)=>{
                state.user = action.payload
                state.isLoggedIn=true
            })


        builder
            .addCase(logout.fulfilled,(state)=>{
                state.jwt = null,
                state.isLoggedIn = false,
                state.user = false,
                state.otpSent = false
            })
    }
})

export default authSlice.reducer