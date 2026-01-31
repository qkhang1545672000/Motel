import api from "@/lib/axios"

const roomService = {
   addRoom:async (roomCode:string,floor:number,price:string,status:string,note:string | "")=>{

     const res = await api.post("/rooms",{roomCode,floor,price,status,note});  
     return res.data;

   },  

   deleteRoom: async (id:number)=>{

    const res = await api.delete(`/rooms/${id}`); 
    return res.data;
   },  
   updateRoom: async (id:string,roomCode:string,floor:number,price:string,status:string,note:string | "") => {
    try {
      const res = await api.put(`/rooms/${id}`,{roomCode,floor,price,status,note});   
   
    return res.data;
    } catch (error) {
        const message =
      error?.response?.data?.message || "Lỗi hệ thống";

    // 👉 QUAN TRỌNG: ném message lên trên
    throw message;
    }
    
    
   },
   
   fetchAll: async ()=>{
    const res = await api.get("/rooms");  
    
    return res.data;
   }

   




} 

export default roomService;