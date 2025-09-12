import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";

export const chatWithAI = createAsyncThunk<any,{jwt:string | "",req:any}>("chat/chatWithAI",
    async({jwt,req},{rejectWithValue})=>{
        try {
            const response = await api.post("/chat/openai",req,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            });
            console.log("chat with ai ", response.data)
            return response.data
        } catch (error:any) {
            console.log("error ",error)
            return rejectWithValue(error.response.data)
        }
    }
)

interface ChatState {
  message: string;
  conversation: any[];
  loading: boolean;
  error: string | null;
}
const initialState:ChatState = {
    message:"",
    conversation:[],
    loading:false,
    error:null
}

const chatSlice = createSlice({
    name:"chat",
    initialState,
    reducers:{
        addMessage: (state, action) => {
      state.conversation.push(action.payload)
    }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(chatWithAI.pending,(state)=>{
                state.loading = true,
                state.error=null
            })
            .addCase(chatWithAI.fulfilled,(state,action)=>{
                state.loading = false,

                state.conversation.push({ sender: "bot", text: action.payload })
            })
            .addCase(chatWithAI.rejected,(state,action)=>{
                state.loading = false,
                state.error = action.payload  as string
            })
    }
})

export default chatSlice.reducer