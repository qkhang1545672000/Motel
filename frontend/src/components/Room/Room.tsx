import { IoIosAddCircleOutline } from "react-icons/io";

const Room = () => {
  return (
    <div className="flex flex-col p-4 space-y-2 overflow-hidden w-[100%] min-h-[160px] rounded-[10px] shadow-sm bg-white">
      <div className="p-[10px]">
        <h1 className="text-[25px]">Phòng 101</h1>

        <div className="flex items-center justify-center bg-[#f6f5fa] px-[6px] w-fit rounded-2xl">
          <IoIosAddCircleOutline />
          <p className="pl-[4px]">Trống</p>
        </div>
      </div>

      <div className="bg-[#f9f9fb] p-[10px]">
        <h1>Trống</h1>
      </div>

      <div className="flex items-center bg-[#f6f5fa] pl-[10px] h-[90px]">Trống</div>
    </div>
  );
};

export default Room;
