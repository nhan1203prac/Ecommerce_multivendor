import axios from 'axios'
const api = ""
export const fetchProducts = async()=>{
    try{
        const response = await axios.get(api)
        console.log("response ",response)
    }catch(err){
        console.log(err)
    }
}