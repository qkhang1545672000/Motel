import api from "@/lib/axios"

const roomService = {
   addRoom:async (roomCode:string,floor:number,price:string,status:string,note:string | "")=>{

     const res = await api.post("/rooms",{roomCode,floor,price,status,note});  
     return res.data;

   },  

   deleteRoom: async (id:number)=>{

    const res = await api.delete(`/room/${id}`); 
    return res.data;
   }, 
   
   fetchAll: async ()=>{
    const res = await api.get("/rooms"); 
    return res.data;
   }

   




} 

export default roomService;