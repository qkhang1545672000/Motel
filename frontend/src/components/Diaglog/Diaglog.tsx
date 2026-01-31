import { Button } from "@/components/ui/button";

import { STATUS } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState, type ReactNode } from "react";
import { Combobox } from "../Combobox/Combobox";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import roomStore from "@/Store/RoomStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { cn } from "@/lib/utils";
import type { Room } from "@/Types/Room";
import Aler from "../Aler/Aler";
import tenantStore from "@/Store/TenantStore";
import ListMiniCheck from "../ListMiniCheck/ListMiniCheck";

const signUpSchema = z.object({
  code: z.string().min(1, "Vui lòng nhập mã phòng"),
  floor: z.number().min(1, "Số lầu không hợp lệ"),
  status: z.string().min(1, "Vui lòng chọn trạng thái"),
  note: z.string().optional(),
  price: z.string().min(1, "Số tiền không hợp lệ"),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;
type DialogProps = {
  children: ReactNode;
  room?: Room;
  disabled: boolean;
};

const Dialogs = ({ children, disabled = true, room }: DialogProps) => {
  const { addRoom, getRoom, updateRoom } = roomStore();
  const { getTenant, Tenants } = tenantStore();
  const myTenants = Tenants?.filter((t) => t.room?._id === room?._id); //khách thuê trọ phòng này
  const NotMyTenants = Tenants?.filter((t) => t.room?._id !== room?._id); //khách thuê khác phòng này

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
  useEffect(() => {
    getTenant();
  }, []);
  const tenants = Tenants ?? [];
  useEffect(() => {
    if (room) {
      reset({
        code: room?.roomCode,
        floor: room?.floor,
        status: room?.status,
        note: room?.note,
        price: String(room.price),
      });
    }
  }, [room, reset]);
  const onSubmit = async (data: SignUpFormValues) => {
    const { code, floor, status, note, price } = data;
    if (disabled) {
      await addRoom(code, floor, price, status, note ?? "Không có ghi chú");
    } else {
      await updateRoom(room?._id, code, floor, price, status, note ?? "Không có ghi chú");
    }
    // giả lập call API

    getRoom();
    reset();
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={cn(disabled ? " " : "inline-block w-full  cursor-pointer")}>
          {disabled ? <Button variant="outline">{children}</Button> : children}
        </div>
      </DialogTrigger>
      {disabled ? (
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
                      options={Object.values(STATUS)}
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
      ) : (
        <DialogContent className="sm:max-w-[600px] bg-white">
          <DialogHeader>
            <DialogTitle>Thông tin phòng</DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="info" className="w-full">
            {/* TAB HEADER */}
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="info">Thông tin</TabsTrigger>
              <TabsTrigger value="tenant">Người thuê</TabsTrigger>
            </TabsList>

            {/* TAB 1: THÔNG TIN PHÒNG */}
            <TabsContent value="info">
              {/* FORM CẬP NHẬT */}
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 mt-4">
                {/* ---- Mã phòng + Số lầu ---- */}
                <div className="flex gap-2">
                  <div className="grid gap-1 flex-1">
                    <Label>Mã phòng</Label>
                    <Input {...register("code")} />
                  </div>

                  <div className="grid gap-1 w-[120px]">
                    <Label>Số lầu</Label>
                    <Input
                      type="number"
                      {...register("floor", { valueAsNumber: true })}
                    />
                  </div>
                </div>

                {/* ---- Trạng thái ---- */}
                <div className="grid gap-1">
                  <Label>Trạng thái</Label>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Combobox
                        options={Object.values(STATUS)}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Chọn trạng thái"
                      />
                    )}
                  />
                </div>

                {/* ---- Ghi chú ---- */}
                <div className="grid gap-1">
                  <Label>Ghi chú</Label>
                  <Input {...register("note")} />
                </div>

                {/* ---- Giá phòng ---- */}
                <div className="grid gap-1">
                  <Label>Giá phòng</Label>
                  <Input type="number" {...register("price")} />
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>

                  <Aler isSubmitting={isSubmitting}>Cập nhật</Aler>
                </DialogFooter>
              </form>
            </TabsContent>

            {/* TAB 2: NGƯỜI THUÊ */}
            <TabsContent value="tenant">
              <div className="mt-4 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Số người thuê: <b>{myTenants.length}</b>
                </p>

                {myTenants.length === 0 ? (
                  <p className="text-sm text-gray-500">Chưa có người thuê</p>
                ) : (
                  <ul className="space-y-2 max-h-[200px] overflow-y-auto">
                    {myTenants.map((t) => (
                      <li
                        key={t._id}
                        className="flex items-center justify-between rounded-md border p-2">
                        <div>
                          <p className="font-medium">{t.name}</p>
                          <p className="text-sm text-muted-foreground">{t.phone}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </DialogClose>
                <ListMiniCheck data={NotMyTenants} room={room}>
                  Thêm khách thuê
                </ListMiniCheck>
              </DialogFooter>
            </TabsContent>
          </Tabs>
        </DialogContent>
      )}
    </Dialog>
  );
};

export default Dialogs;
