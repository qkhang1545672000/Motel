import List from "@/components/List/List";
import Header from "@/components/Header/Header";
import { Separator } from "@radix-ui/react-separator";
import FilerRoom from "@/components/FilerRoom/FilerRoom";
import { useEffect, useState } from "react";
import Dialogs from "@/components/Diaglog/Diaglog";
import PaginationDe from "@/components/Pagination/Pagination";
import { visibleRoomLimit } from "@/lib/data";
import roomStore from "@/Store/RoomStore";
import MyRoom from "@/components/MyRoom/MyRoom";

const Room = () => {
  const { Rooms, getRoom } = roomStore();

  const [page, setPage] = useState(1); // trang hiện tại
  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const [filter, setFilter] = useState("all");
  const allRooms = Rooms?.rooms?.all ?? [];

  const filterRooms = allRooms.filter((room) => {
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

  const visibleRoom = filterRooms.slice(
    (page - 1) * visibleRoomLimit,
    page * visibleRoomLimit,
  );
  if (visibleRoom.length === 0) {
    handlePrev();
  } // lấy task hiện tại
  const totalPages = Math.ceil(filterRooms.length / visibleRoomLimit);

  useEffect(() => {
    getRoom();
  }, []);

  return (
    <div>
      <Header wrapper={<Dialogs disabled={true}>Thêm phòng</Dialogs>} />
      <Separator className="text-[#f6f5fa] border  mb-[20px]" />
      <FilerRoom filter={filter} setFilter={setFilter} />
      {/* lộc phòng(room) theo trạng thái */}
      <List
        listRoom={visibleRoom}
        renderItem={(room) => (
          <Dialogs room={room} disabled={false}>
            <MyRoom room={room} />
          </Dialogs>
        )} //Danh sách các phòng
      />

      <PaginationDe
        handleNext={handleNext}
        handlePrev={handlePrev}
        handlePageChange={handlePageChange}
        page={page}
        totalPages={totalPages}
      />
    </div> //Phân trang
  );
};
export default Room;
