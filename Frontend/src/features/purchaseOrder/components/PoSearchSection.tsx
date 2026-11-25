import { useEffect, useState } from "react";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import { listWareHouses } from "../../warehouse/services/warehouseService";
import axios from "axios";
import type { PoFilters } from "../types/PurchaseOrder";
import { Search, X } from "lucide-react";

interface Props {
  filters: PoFilters;
  onFiltersChange: (filter: PoFilters) => void;
}

const PoSearchSection = ({ filters, onFiltersChange }: Props) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [warehouses, setWarehouses] = useState<WarehouseI[]>([]);

  const fetchWarehouses = async () => {
    try {
      const response = await listWareHouses();
      console.log("warehouses", response.warehouses);
      setWarehouses(response.warehouses ?? []);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouses", error.response?.data);
      }
    }
  };

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({
        ...filters,
        search: searchTerm.trim(),
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchWarehouses();
  }, []);

  // Clear filters
  const handleClearFilters = () => {
    setSearchTerm("");

    onFiltersChange({
      search: "",
      warehouseId: "",
      status: "",
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#25313D] bg-[#111B25] p-4 lg:flex-row lg:items-center lg:justify-between">

      {/* Search */}
      <div className="relative w-full lg:max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          type="text"
          placeholder="Search PO ID, supplier, product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-[#25313D] bg-[#0B1118] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-500"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Warehouse */}
        <select
          value={filters.warehouseId}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              warehouseId: e.target.value,
            })
          }
          className="rounded-lg border border-[#25313D] bg-[#0B1118] px-3 py-3 text-sm text-slate-300 outline-none focus:border-cyan-500"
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
              status: e.target.value,
            })
          }
          className="rounded-lg border border-[#25313D] bg-[#0B1118] px-3 py-3 text-sm text-slate-300 outline-none focus:border-cyan-500"
        >
          <option value="">All Statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="RECEIVED">Received</option>
        </select>

        {/* Clear Filters */}
        <button
          type="button"
          onClick={handleClearFilters}
          className="flex items-center gap-2 rounded-lg border border-[#25313D] px-4 py-3 text-sm text-slate-400 transition hover:border-rose-500/50 hover:text-rose-400"
        >
          <X size={16} />
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default PoSearchSection;