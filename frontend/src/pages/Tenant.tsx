import DialogTenant from "@/components/DiaglogTenant/DiaglogTenant";
import Header from "@/components/Header/Header";
import ItemTenant from "@/components/ItemTenant/ItemTenant";
import List from "@/components/List/List";
import { Separator } from "@radix-ui/react-separator";
import tenantStore from "@/Store/TenantStore";
import { useEffect } from "react";
const Tenant = () => {
  const { Tenants, getTenant } = tenantStore();
  useEffect(() => {
    getTenant();
  }, []);
  console.log(Tenants);
  return (
    <div>
      <Header wrapper={<DialogTenant disabled={true}>Thêm người thuê</DialogTenant>} />
      <Separator className="text-[#f6f5fa] border  mb-[20px]" />
      <List
        listRoom={Tenants}
        renderItem={(Tenant) => (
          <DialogTenant disabled={false}>
            <ItemTenant itemTenant={Tenant} />
          </DialogTenant>
        )}
      />
    </div>
  );
};
export default Tenant;
