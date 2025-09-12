import { Button, IconButton, Paper, TextField } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { teal } from '@mui/material/colors';
import React, { useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { chatWithAI } from '../../../State/customer/ChatbotSlice';
import SendIcon from '@mui/icons-material/Send';

const ChatbotForm = ({setOpen,item}:{setOpen:any,item:any}) => {
      const inputRef = useRef<HTMLInputElement>(null)
      const dispatch = useAppDispatch()
      const {chatbot} = useAppSelector(store=>store)
      const handleSend = () => {
         const value = inputRef.current?.value.trim()
          if (!value) return
    
          dispatch({
            type: "chat/addMessage",
            payload: { sender: "user", text: value }
          })
          const data = {
            q: value,
            productId: item==null?null:item.id,
          }
    
          dispatch(chatWithAI({ jwt: localStorage.getItem("jwt") || "", req:data }))
    
          if (inputRef.current) {
            inputRef.current.value = ""
          }
          }
  return (
    <div>
        <Paper
            onClick={(e)=>e.stopPropagation()}
          elevation={6}
          sx={{
            position: "fixed",
            bottom: 80,
            right: 16,
            width: 450,
            height: 550,
            display: "flex",
            flexDirection: "column",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: teal[600],
              color: "white",
              padding: "8px 12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            
          >
            <span>Chat Support</span>
            <IconButton onClick={() => setOpen(false)} size="small">
              <CloseIcon sx={{ color: "white" }} />
            </IconButton>
          </div>

          {/* Nội dung chat */}
          <div style={{ flex: 1, padding: 8, overflowY: "auto" }}>
            <p><b>Support:</b> Hi, What do you need, Ask me anything?</p>
           {chatbot.conversation.map((item:any, index:any) => {
  // tách text theo dòng
  const parts = item.text.split(/\n/)
  console.log("parts", parts)
  return (
    <div
      key={index}
      className={`flex w-full my-1 ${
        item.sender === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        style={{ whiteSpace: "pre-line" }}
        className={`px-3 py-2 rounded-2xl max-w-[70%] ${
          item.sender === "user"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-900"
        }`}
      >
        {item.sender !== "user" && (
          <strong className="block text-xs text-gray-500 mb-1">
            {item.sender}
          </strong>
        )}

        {/* render từng dòng: nếu có prefix image: thì show img, ngược lại show text */}
        {parts.map((line: any, i: any) => {
  // regex tìm tất cả url
  const urls = line.match(/https?:\/\/[^\s)>\]"']+/g)
          console.log("urls ",urls)
  if (urls) {
    return (
      <div key={i} className="my-2 flex flex-col gap-2">
        {urls.map((rawUrl: string, j: number) => {
          // const cleanUrl = rawUrl.replace(/\)\]?$/, "");
          return (
            <img
              key={j}
              src={rawUrl}
              alt="response-img"
              className="rounded-lg max-w-full"
            />
          )
        })}
      </div>
    )
  }

  return <p key={i}>{line}</p>
})}

      </div>
    </div>
  )
})}


      {chatbot.loading && (
        <div className="flex w-full my-1 justify-start">
          <div className="px-3 py-2 rounded-2xl bg-gray-200 text-gray-900 max-w-[70%] flex items-center gap-1">
            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
            <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
          </div>
        </div>
      )}


          </div>

          <div style={{ padding: 8, borderTop: "1px solid #ddd" }} className='flex '>
            <TextField
              fullWidth
              size="small"
              placeholder="Nhập tin nhắn..."
              inputRef={inputRef}
              onKeyDown={(e)=>{
                if(e.key ==="Enter"){
                  e.preventDefault();
                  handleSend()
                } 
              }}
            />
            <Button onClick={()=>handleSend}>
              <SendIcon sx={{color:teal[400]}}/>
            </Button>
          </div>
        </Paper>
    </div>
  )
}

export default ChatbotForm
