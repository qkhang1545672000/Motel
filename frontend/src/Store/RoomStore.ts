
import type { ManagerRoom } from '@/Types/managerRoom'; 
import roomService from '@/services/roomSevice';
import { toast } from 'sonner';

import {create} from 'zustand';
 const roomStore = create<ManagerRoom> ((set,get)=>({ 
  Rooms:[],
  addRoom:async(roomCode,floor,price,status,note)=>{
    try {
         const svNew= await roomService.addRoom(roomCode,floor,price,status,note)
         console.log('thêm sinh viên vào thành công '); 
         set((state)=>({
          SVs:[...state.Rooms,svNew]
         })); 
         return svNew.message;
    } catch (error) { 
      console.log(error);
        

        
    }
  }, 
  deleteRoom:async(id:number)=>{
    try { 
           await roomService.deleteRoom(id);   
         console.log('xóa sinh viên vào thành công '); 
         set((state)=>({
          SVs:state.Rooms.filter((sv)=>sv._id !==id)
         })); 
        
    } catch (error) { 
        console.log(error);
        
    }
  }, 
  updateRoom: async (id: string,roomCode:string,floor:number,price:string,status:string,note:string | "") => {
  try {
    const svNew = await roomService.updateRoom(id,roomCode,floor,price,status,note);
   
    set((state) => ({
      Rooms: state.Rooms.rooms.all.map((room) =>
        room._id === id ? svNew : room
      ),
    }));
  
    console.log("Cập nhật phòng thành công");
  } catch (error) {
   const message =
      typeof error === "string"
        ? error
        : error?.response?.data?.message || "Cập nhật phòng thất bại";

  
    toast.error(message);
    
  }
},
  getRoom:async()=>{
    try {
         const data = await roomService.fetchAll(); 
         console.log('Lấy danh sách sinh viên thành công'); 
         set({Rooms:data});
    } catch (error) {
        console.log(error);
    }
  }, 
  
  
})); 
export default roomStore;