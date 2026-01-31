import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ItemCheck from "../ItemCheck/ItemCheck";
import TooltipWrapper from "../Tooltip/Tooltip";
import type { Tenant } from "@/Types/Tenant";
import { data } from "react-router";
import { useState } from "react";
import tenantStore from "@/Store/TenantStore";
import type { Room } from "@/Types/Room";
import { toast } from "sonner";

interface Props {
  children: React.ReactNode;
  data: Tenant[];
  room: Room;
}
export function ListMiniCheck({ children, data, room }: Props) {
  const { updateRoomTenant, getTenant } = tenantStore();
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const handleCheck = (id: string, checked: boolean) => {
    setCheckedIds((prev) =>
      checked ? [...prev, id] : prev.filter((itemId) => itemId !== id),
    );
  };

  const handleSubmit = async () => {
    await updateRoomTenant(checkedIds, room._id);
    toast.success(`cập nhật thành công`);
    await getTenant();
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">{children}</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
            {data.map((item) => (
              <div key={item._id} className="col-span-1 sm:col-span-1 lg:col-span-3">
                <TooltipWrapper content={item.name}>
                  <ItemCheck tenant={item} onCheck={handleCheck} />
                </TooltipWrapper>
              </div>
            ))}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" onClick={() => setOpen(!open)}>
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
export default ListMiniCheck;
