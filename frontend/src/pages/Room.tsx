import List from "@/components/List/List";
import Header from "@/components/Header/Header";
import { Separator } from "@radix-ui/react-separator";
import FilerRoom from "@/components/FilerRoom/FilerRoom";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

const Room = () => {
  const [listRoom, setListRoom] = useState([]);
  const [show, setShow] = useState(false);
  const [filter, setFilter] = useState("all");
  const filterRooms = listRoom.filter((room) => {
    switch (filter) {
      case "empty":
        return room.status === "empty"; // chỉ lấy task active
      case "occupied":
        return room.status === "occupied"; // chỉ lấy task completed
      case "late":
        return room.status === "late";
      default:
        return true; // all → lấy tất cả
    }
  });

  const fectchListRoom = async () => {
    try {
      const res = await api.get("/rooms/");
      setListRoom(res.data.rooms.all);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fectchListRoom();
  }, []);

  return (
    <div>
      <Header show={show} setShow={setShow} />
      <Separator className="text-[#f6f5fa] border  mb-[20px]" />
      <FilerRoom filter={filter} setFilter={setFilter} />
      <List listRoom={filterRooms} />
    </div>
  );
};
export default Room;
