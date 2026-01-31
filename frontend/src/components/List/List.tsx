import { SidebarInset } from "../ui/sidebar";

type ListProps<T> = {
  listRoom: T[];
  renderItem: (room: T, index: number) => React.ReactNode;
};

const List = <T,>({ listRoom, renderItem }: ListProps<T>) => {
  return (
    <SidebarInset>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
        {listRoom.map((room, index) => (
          <div key={index} className="col-span-1 sm:col-span-1 lg:col-span-3 ">
            {renderItem(room, index)}
          </div>
        ))}
      </div>
    </SidebarInset>
  );
};
export default List;
