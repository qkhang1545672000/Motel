import noImage from "../../assets/no-image.png";
import type { Tenant } from "@/Types/Tenant";
interface Props {
  itemTenant: Tenant;
}
const ItemTenant = ({ itemTenant }: Props) => {
  return (
    <div className="flex flex-col p-4 space-y-2 overflow-hidden w-[250px] min-h-[160px] rounded-[10px] shadow-sm bg-white">
      <div>
        <img className="h-[150px] w-[100%]" src={noImage} alt="" />
      </div>
      <div className="p-[10px]">
        <h1 className="text-[25px]">{itemTenant.name}</h1>

        <div className="flex items-center justify-center  w-fit rounded-2xl px-[6px] py-[4px]">
          <p className="">phòng {itemTenant.room?.roomCode}</p>
        </div>
      </div>
    </div>
  );
};
export default ItemTenant;
