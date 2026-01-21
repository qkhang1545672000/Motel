
import type { ManagerRoom } from '@/Types/managerRoom'; 
import roomService from '@/services/roomSevice';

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