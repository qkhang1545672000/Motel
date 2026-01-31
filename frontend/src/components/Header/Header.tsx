import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import Dialogs from "../Diaglog/Diaglog";

interface Props {
  wrapper: React.ReactNode;
}
const Header = ({ wrapper }: Props) => {
  return (
    <div className="grid grid-cols-12 gap-4 pb-[20px]">
      <div className="col-span-5">
        <Input type="email" placeholder="Email" />
      </div>

      <div className="col-span-7 flex gap-2">
        {wrapper}
        <Button>Thêm khách</Button>
      </div>
    </div>
  );
};
export default Header;
