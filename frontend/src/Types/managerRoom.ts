import type { Room } from "./Room.ts";

export interface ManagerRoom {
    Rooms: Room[];
    addRoom(roomCode:string,floor:number,price:string,status:string,note:string):Promise<void>; 
    deleteRoom(id:number):Promise<void>;  
    
    getRoom():Promise<void>;



}