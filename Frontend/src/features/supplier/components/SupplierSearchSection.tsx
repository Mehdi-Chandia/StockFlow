
import { useEffect, useState } from "react";
import { Search, RotateCcw } from "lucide-react";
import type { SupplierFilters } from "../types/supplier";
import { SupplierCategory, SupplierStatus } from "../types/supplier";

interface Props {
  filters: SupplierFilters;
  onFilterChange: (filter: SupplierFilters) => void;
}

const SupplierSearchSection = ({
  filters,
  onFilterChange,
}: Props) => {
  const [searchTerm, setSearchTerm] = useState(filters.search);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== filters.search) {
        onFilterChange({
          ...filters,
          search: searchTerm,
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, filters, onFilterChange]);

  // Update category and status
  const handleFilterChange = (
    field: "category" | "status",
    value: string
  ) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");

    onFilterChange({
      search: "",
      status: "",
      category: "",
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#25313D] bg-[#111B25] p-4 md:flex-row md:items-center">

      {/* Search */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search supplier, company or city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-cyan-500"
        />
      </div>

      {/* Category */}
      <select
        value={filters.category}
        onChange={(e) =>
          handleFilterChange("category", e.target.value)
        }
        className="rounded-lg border border-[#2A3036] bg-[#0B1118] p-3 text-sm text-white outline-none focus:border-cyan-500"
      >
        <option value="">All Categories</option>

        {Object.values(SupplierCategory).map((category) => (
          <option key={category} value={category}>
            {category.replaceAll("_", " ")}
          </option>
        ))}
      </select>

      {/* Status */}
      <select
        value={filters.status}
        onChange={(e) =>
          handleFilterChange("status", e.target.value)
        }
        className="rounded-lg border border-[#2A3036] bg-[#0B1118] p-3 text-sm text-white outline-none focus:border-cyan-500"
      >
        <option value="">All Statuses</option>

        {Object.values(SupplierStatus).map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      {/* Clear */}
      <button
        type="button"
        onClick={clearFilters}
        className="flex items-center justify-center gap-2 rounded-lg border border-[#2A3036] px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-500 hover:text-cyan-400"
      >
        <RotateCcw size={16} />
        Clear
      </button>

    </div>
  );
};

export default SupplierSearchSection;
