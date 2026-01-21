import List from "@/components/List/List";
import Header from "@/components/Header/Header";
import { Separator } from "@radix-ui/react-separator";
import FilerRoom from "@/components/FilerRoom/FilerRoom";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

const Room = () => {
  const [listRoom, setListRoom] = useState([]);
  const [show, setShow] = useState(false);

  const fectchListRoom = async () => {
    try {
      const res = await api.get("/rooms/");
      setListRoom(res.data);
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
      <FilerRoom />
      <List listRoom={listRoom} />
    </div>
  );
};
export default Room;
