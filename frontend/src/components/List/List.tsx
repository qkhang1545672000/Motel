import Header from "../Header/Header";
import Room from "../Room/Room";
import { SidebarInset } from "../ui/sidebar";
export type RoomType = {
  _id: string;
  roomCode: string;
  floor: number;
  price: number;
  status: "empty" | "renting" | "late"; // có thể mở rộng
  note: string;
  isActive: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  __v: number;
};
type ListProps = {
  listRoom: RoomType[];
};

const List = ({ listRoom }: ListProps) => {
  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);
  return (
    <SidebarInset>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
        {listRoom.map((_, id) => (
          <div key={id} className="col-span-1 sm:col-span-1 lg:col-span-3 ">
            <Room />
          </div>
        ))}
      </div>
    </SidebarInset>
  );
};
export default List;
