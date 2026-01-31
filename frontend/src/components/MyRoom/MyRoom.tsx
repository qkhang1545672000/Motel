import { cn } from "@/lib/utils";
import type { Room } from "@/Types/Room";
import { IoIosAddCircleOutline } from "react-icons/io";
import { STATUS } from "@/lib/data.ts";
interface Props {
  room: Room;
}
const statusStyles: Record<string, string> = {
  empty: "bg-green-100 text-green-700 border-green-300",
  occupied: "bg-blue-100 text-blue-700 border-blue-300",
  late: "bg-red-100 text-red-700 border-red-300",
  maintenance: "bg-yellow-100 text-yellow-700 border-yellow-300",
};
const MyRoom = ({ room }: Props) => {
  return (
    <div className="flex flex-col p-4 space-y-2 overflow-hidden w-[100%] min-h-[160px] rounded-[10px] shadow-sm bg-white">
      <div className="p-[10px]">
        <h1 className="text-[25px]">{room.roomCode}</h1>

        <div
          className={cn(
            "flex items-center justify-center ",
            statusStyles[room.status],
            " w-fit rounded-2xl px-[6px] py-[4px]",
          )}>
          <IoIosAddCircleOutline />
          <p className="pl-[4px] ">{STATUS[room.status].label}</p>
        </div>
      </div>

      <div className="bg-[#f9f9fb] p-[10px]">
        <h1>Trống</h1>
      </div>

      <div className="flex items-center bg-[#f6f5fa] pl-[10px] h-[90px]">Trống</div>
    </div>
  );
};

export default MyRoom;
