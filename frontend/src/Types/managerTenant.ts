import type { Tenant } from "./Tenant.ts";

export interface ManagerTenant {
    Tenants: Tenant[];
    addTenant(name:string,sex:"male"|"female",password:string,phone:string,cccd:string,address:string,room:string):Promise<void>; 
    deleteTenant(id:number):Promise<void>;  
    updateRoomTenant(tenantIds:string[],room:string):Promise<void>;
    getTenant():Promise<void>;



}