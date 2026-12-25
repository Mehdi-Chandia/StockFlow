
import { Warehouse } from "lucide-react";
import type { WarehouseI } from "../../features/warehouse/types/warehouse";
import { Link } from "react-router-dom";

interface props {
  warehouses: WarehouseI[];
}

const WarehouseStockLevel = ({ warehouses }: props) => {
  const recentWarehouses = warehouses.slice(0, 5);

  return (
    <div className="ml-4 flex flex-col gap-3 bg-[#1B1F23] border border-[#2A3036] p-4 rounded-xl h-full">
      <div className="flex justify-between items-center">
        <h3 className="text-[#F3F4F6]">Warehouse Overview</h3>
        <Link to={"/warehouse"} className="text-[#A1A1AA] text-xs hover:scale-105 hover:text-blue-500">
          View All →
        </Link>
      </div>

      {recentWarehouses.length > 0 ? (
        recentWarehouses.map((item) => (
          <div key={item._id} className="flex gap-3 items-center justify-between border border-[#2A3036] p-2 rounded-2xl hover:bg-[#20252A]">
            <span className="bg-[#71717A]/10 text-[#71717A] p-2 rounded-full">
              <Warehouse size={18} />
            </span>

            <div className="flex-1 min-w-0">
              <p className="text-sm">{item.name}</p>
              <span className="text-[#A1A1AA] text-xs">
                {item.city} · {item.code}
              </span>
            </div>

            <span className={`text-xs px-2 py-1 rounded-lg ${
              item.status === "ACTIVE"
                ? "text-emerald-400 bg-emerald-400/10"
                : "text-red-400 bg-red-400/10"
            }`}>
              {item.status}
            </span>
          </div>
        ))
      ) : (
        <p className="text-center text-[#71717A] py-6">No warehouses found</p>
      )}
    </div>
  );
};

export default WarehouseStockLevel;
