export interface Room { 
     _id:string;
     roomCode: string; 
     floor: number; 
     price:number; 
     status: "empty" | "occupied" | "late" | "maintenance"; 
     note:string | ""; 
     
}