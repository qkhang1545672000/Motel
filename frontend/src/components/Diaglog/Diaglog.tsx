import { Button } from "@/components/ui/button";

import { status as Statues } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ReactNode } from "react";
import { Combobox } from "../Combobox/Combobox";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import roomStore from "@/Store/RoomStore";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const signUpSchema = z.object({
  code: z.string().min(1, "Vui lòng nhập mã phòng"),
  floor: z.number().min(1, "Số lầu không hợp lệ"),
  status: z.string().min(1, "Vui lòng chọn trạng thái"),
  note: z.string().optional(),
  price: z.string().min(1, "Số tiền không hợp lệ"),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;
type DialogProps = {
  children: ReactNode; // text trên nút
};

const Dialogs = ({ children }: DialogProps) => {
  const { addRoom } = roomStore();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      code: "",
      floor: 1,
      status: "",
      note: "",
      price: "",
    },
  });
  const onSubmit = async (data: SignUpFormValues) => {
    const { code, floor, status, note, price } = data;
    console.log(status);
    // giả lập call API
    await addRoom(code, floor, price, status, note ?? "Không có ghi chú");

    reset();
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{children}</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>Thêm phòng</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          {/* Mã phòng + Số lầu */}
          <div className="flex gap-2">
            <div className="grid gap-1 flex-1">
              <Label>Mã phòng</Label>
              <Input placeholder="Mã phòng" {...register("code")} />
              {errors.code && (
                <p className="text-sm text-red-500">{errors.code.message}</p>
              )}
            </div>

            <div className="grid gap-1 w-[120px] flex-1">
              <Label>Số lầu</Label>
              <Input
                type="number"
                min={1}
                onKeyDown={(e) => e.preventDefault()}
                {...register("floor", { valueAsNumber: true })}
              />
              {errors.floor && (
                <p className="text-sm text-red-500">{errors.floor.message}</p>
              )}
            </div>
          </div>

          {/* Trạng thái */}
          <div className="grid gap-1">
            <Label>Trạng thái</Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <>
                  <Combobox
                    options={Statues}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Chọn trạng thái"
                  />
                  {errors.status && (
                    <p className="text-sm text-red-500">{errors.status.message}</p>
                  )}
                </>
              )}
            />
          </div>

          {/* Ghi chú */}
          <div className="grid gap-1">
            <Label>Ghi chú</Label>
            <Input placeholder="Ghi chú" {...register("note")} />
          </div>
          <div className="grid gap-1  ">
            <Label>Giá phòng</Label>
            <Input type="number" min={1} {...register("price")} />
            {errors.price && (
              <p className="text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Đăng ký
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Dialogs;
