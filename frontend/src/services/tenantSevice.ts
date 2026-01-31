import api from "@/lib/axios"

const tenantService = {
   addTenant:async (name:string,sex:"male"|"female",password:string,phone:string,cccd:string,address:string,room:string)=>{

  try {
       const res = await api.post("/tenants",{name,sex,password,phone,cccd,address,room});   
       console.log(res.data);
     return res.data;
  } catch (error) {
     const message =
      error?.response?.data?.message || "Lỗi hệ thống";

    // 👉 QUAN TRỌNG: ném message lên trên
    throw message;
  }

   },  

   deleteTenant: async (id:number)=>{

    const res = await api.delete(`/tenants/${id}`); 
    return res.data;
   },  
updateRoomTenant: async (tenantIds: string[], room: string) => {
  try {
    const res = await api.post("/tenants/croom", { tenantIds, room });
    return res.data;
  } catch (error) {
    console.error("Lỗi updateRoomTenant", error);
    throw error;
  }
},
   
   fetchAll: async ()=>{
    const res = await api.get("/tenants"); 
    return res.data; 
   }

   




} 

export default tenantService;