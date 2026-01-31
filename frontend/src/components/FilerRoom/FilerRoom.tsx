import { Button } from "../ui/button";

interface Props {
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}

const FilerRoom = ({ filter, setFilter }: Props) => {
  return (
    <div className="mb-[10px] flex gap-4 ">
      <Button
        variant={filter === "all" ? "gradient" : "ghost"}
        onClick={() => setFilter("all")}>
        Tất cả
      </Button>
      <Button
        variant={filter === "empty" ? "gradient" : "ghost"}
        onClick={() => setFilter("empty")}>
        Phòng trống
      </Button>
      <Button
        variant={filter === "occupied" ? "gradient" : "ghost"}
        onClick={() => setFilter("occupied")}>
        Đang thuê
      </Button>
      <Button
        variant={filter === "late" ? "gradient" : "ghost"}
        onClick={() => setFilter("late")}>
        Trễ tiền
      </Button>
    </div>
  );
};
export default FilerRoom;
