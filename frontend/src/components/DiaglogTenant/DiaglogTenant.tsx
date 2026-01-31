import { Button } from "@/components/ui/button";

import { STATUS } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, type ReactNode } from "react";
import { Combobox } from "../Combobox/Combobox";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import tenantStore from "@/Store/TenantStore";
import roomStore from "@/Store/RoomStore";
import { Sex } from "@/lib/data";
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

import type { Tenant } from "@/Types/Tenant";

const signUpSchema = z
  .object({
    name: z.string().min(3, "Vui lòng nhập họ và tên"),
    sex: z.enum(["male", "female"]),
    password: z.string().min(1, "Vui lòng nhập mật khẩu"),
    password2: z.string().min(1, "Vui lòng nhập mật khẩu"),
    phone: z.string().min(1, "Số điện thoại không hợp lệ"),
    cccd: z.string().min(1, "Vui lòng cccd đúng "),
    address: z.string().min(1, "Vui lòng nhập địa chỉ"),
    room: z.string().min(1, "vui lòng nhập mã phòng"),
  })
  .refine((data) => data.password === data.password2, {
    message: "Mật khẩu nhập lại không khớp",
    path: ["password2"], // lỗi hiển thị ở ô nhập lại
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
type DialogProps = {
  children: ReactNode;
  tenant?: Tenant;
  disabled: boolean;
};

const DialogTenant = ({ children, disabled = true, room }: DialogProps) => {
  const { addTenant, getTenant } = tenantStore();
  const { Rooms, getRoom } = roomStore();
  useEffect(() => {
    getRoom();
  }, []);
  const rooms =
    Rooms?.rooms?.all?.map((item) => ({
      value: item._id,
      label: item.roomCode,
    })) ?? [];

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      password: "",
      password2: "",
      phone: "",
      cccd: "",
      address: "",
      room: "",
    },
  });
  const onSubmit = async (data: SignUpFormValues) => {
    const { name, sex, address, cccd, password, phone, room } = data;

    // giả lập call API
    await addTenant(name, sex, password, phone, cccd, address, room);
    getTenant();
    reset();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={cn(disabled ? " " : "inline-block w-full cursor-pointer")}>
          {disabled ? <Button variant="outline">{children}</Button> : children}
        </div>
      </DialogTrigger>
      {disabled ? (
        <DialogContent className="sm:max-w-[425px] bg-white">
          <DialogHeader>
            <DialogTitle>Thêm khách trọ</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 ">
            <div className="max-h-100 overflow-y-auto">
              <div className="flex gap-2">
                <div className="grid gap-1 flex-1">
                  <Label>Họ và tên</Label>
                  <Input placeholder="Mã phòng" {...register("name")} />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid gap-1 w-[120px] flex-1">
                  <div className="grid gap-1">
                    <Label>Giới tính</Label>
                    <Controller
                      name="sex"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Combobox
                            options={Object.values(Sex)}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Chọn trạng thái"
                          />
                          {errors.room && (
                            <p className="text-sm text-red-500">{errors.room.message}</p>
                          )}
                        </>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Trạng thái */}
              <div className="grid gap-1">
                <Label>Số phòng</Label>
                <Controller
                  name="room"
                  control={control}
                  render={({ field }) => (
                    <>
                      <Combobox
                        options={Object.values(rooms)}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Chọn trạng thái"
                      />
                      {errors.room && (
                        <p className="text-sm text-red-500">{errors.room.message}</p>
                      )}
                    </>
                  )}
                />
              </div>
              {/* password 1 */}
              <div className="grid gap-1">
                <Label>Password</Label>
                <Input placeholder="password" {...register("password")} />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>
              {/* password 2 */}
              <div className="grid gap-1">
                <Label>Nhập lại password</Label>
                <Input placeholder="nhập lại password" {...register("password2")} />
                {errors.password2 && (
                  <p className="text-sm text-red-500">{errors.password2.message}</p>
                )}
              </div>
              {/* Ghi chú */}
              <div className="grid gap-1">
                <Label>Số điện thoại</Label>
                <Input placeholder="số điện thoại" {...register("phone")} />
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>
              <div className="grid gap-1  ">
                <Label>CCCD</Label>
                <Input type="number" min={1} {...register("cccd")} />
                {errors.cccd && (
                  <p className="text-sm text-red-500">{errors.cccd.message}</p>
                )}
              </div>
              <div className="grid gap-1  ">
                <Label>Địa chỉ hiện tại</Label>
                <Input type="text" {...register("address")} />
                {errors.address && (
                  <p className="text-sm text-red-500">{errors.address.message}</p>
                )}
              </div>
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
        <DialogContent className="sm:max-w-[425px] bg-white">
          <DialogHeader>
            <DialogTitle>Thông tin</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            {/* Mã phòng + Số lầu */}
            <div className="flex gap-2">
              <div className="grid gap-1 flex-1">
                <Label>Mã phòng</Label>
                <Input placeholder="Mã phòng" {...register("password")} />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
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
      )}
    </Dialog>
  );
};

export default DialogTenant;
