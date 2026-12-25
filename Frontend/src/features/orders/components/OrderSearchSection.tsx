
import { useEffect, useState } from "react";
import type { OrderFilters } from "../types/order";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import { Search, RotateCcw } from "lucide-react";

interface props {
  filters: OrderFilters;
  onFiltersChange: (filter: OrderFilters) => void;
  warehouses: WarehouseI[];
}

const OrderSearchSection = ({
  filters,
  onFiltersChange,
  warehouses
}: props) => {
  const [searchTerm, setSearchTerm] = useState(filters.search);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({
        ...filters,
        search: searchTerm
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleClear = () => {
    setSearchTerm("");
    onFiltersChange({
      search: "",
      warehouseId: "",
      status: ""
    });
  };

  return (
    <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-4 flex flex-col md:flex-row gap-3">

      {/* Search */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
        />

        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#0B1118] border border-[#25313D] rounded-lg pl-10 pr-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
        />
      </div>

      {/* Warehouse */}
      <select
        value={filters.warehouseId}
        onChange={(e) =>
          onFiltersChange({
            ...filters,
            warehouseId: e.target.value
          })
        }
        className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
      >
        <option value="">All Warehouses</option>

        {warehouses.map((warehouse) => (
          <option key={warehouse._id} value={warehouse._id}>
            {warehouse.name}
          </option>
        ))}
      </select>

      {/* Status */}
      <select
        value={filters.status}
        onChange={(e) =>
          onFiltersChange({
            ...filters,
            status: e.target.value as OrderFilters["status"]
          })
        }
        className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
      >
        <option value="">All Statuses</option>
        <option value="PENDING">Pending</option>
        <option value="DELIVERED">Delivered</option>
        <option value="CANCELLED">Cancelled</option>
      </select>

      {/* Clear */}
      <button
        onClick={handleClear}
        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#25313D] text-[#94A3B8] hover:text-white hover:border-cyan-500 transition"
      >
        <RotateCcw size={16} />
        Clear
      </button>
    </div>
  );
};

export default OrderSearchSection;
