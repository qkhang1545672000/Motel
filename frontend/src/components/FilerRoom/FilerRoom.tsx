import { Button } from "../ui/button";

const FilerRoom = () => {
  return (
    <div className="mb-[10px] flex gap-4 ">
      <Button className="bg-[#f9f9fb] text-black  shadow-2xl border">Phòng trống</Button>
      <Button className="bg-[#f9f9fb] text-black shadow-2xl">Đang thuê</Button>
      <Button className="bg-[#f9f9fb] text-black shadow-2xl">Trễ tiền</Button>
    </div>
  );
};
export default FilerRoom;
