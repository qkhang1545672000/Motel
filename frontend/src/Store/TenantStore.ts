

import type { ManagerTenant } from '@/Types/managerTenant';

import tenantService from '@/services/tenantSevice';
import { toast } from 'sonner';

import {create} from 'zustand';
 const tenantStore = create<ManagerTenant> ((set,get)=>({ 
  Tenants:[],
  addTenant:async(name,sex,password,phone,cccd,address,room)=>{
    try {
         const svNew= await tenantService.addTenant(name,sex,password,phone,cccd,address,room)
         console.log('thêm sinh viên vào thành công '); 
         set((state)=>({
          SVs:[...state.Tenants,svNew]
         })); 
         
    } catch (error) {
         const message =
      typeof error === "string"
        ? error
        : error?.response?.data?.message || "Cập nhật phòng thất bại";

  
    toast.error(message);
    }
  }, 
  deleteTenant:async(id:number)=>{
    try { 
           await tenantService.deleteTenant(id);   
         console.log('xóa sinh viên vào thành công '); 
         set((state)=>({
          SVs:state.Tenants.filter((sv)=>sv._id !==id)
         })); 
        
    } catch (error) { 
        console.log(error);
        
    }
  }, 
  updateRoomTenant: async (tenantIds: string[], room: string) => {
  try {
    await tenantService.updateRoomTenant(tenantIds, room);

    console.log("Cập nhật phòng cho người thuê thành công");

    set((state) => ({
      Tenants: state.Tenants.map((tenant) =>
        tenantIds.includes(tenant._id)
          ? { ...tenant, room }
          : tenant
      ),
    }));
  } catch (error) {
    console.error("Lỗi khi cập nhật phòng tenant", error);
  }
},
  getTenant:async()=>{
    try {
         const data = await tenantService.fetchAll(); 
         console.log('Lấy danh sách sinh viên thành công'); 
         set({Tenants:data});
    } catch (error) {
        console.log(error);
    }
  }, 
  
  
})); 
export default tenantStore;