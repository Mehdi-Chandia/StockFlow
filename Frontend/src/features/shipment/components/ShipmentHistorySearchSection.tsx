
import { Search, X, Warehouse } from "lucide-react";
import { useEffect, useState } from "react";
import type { filters } from "../types/shipment";

interface WarehouseOption {
    _id: string;
    name: string;
}

interface Props {
    filters: filters;
    warehouses: WarehouseOption[];
    onFilterChange: (filter: Partial<filters>) => void;
}

const ShipmentHistorySearchSection = ({
    filters,
    warehouses,
    onFilterChange
}: Props) => {

    const [searchTerm, setSearchTerm] = useState(filters.search);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== filters.search) {
                onFilterChange({ search: searchTerm });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleWarehouseChange = (warehouseId: string) => {
        onFilterChange({ warehouseId });
    };

    const handleClearFilters = () => {
        setSearchTerm("");
        onFilterChange({
            search: "",
            warehouseId: ""
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
            <div className="flex flex-col md:flex-row gap-4">

                {/* Search input */}
                <div className="relative flex-1">
                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                    />

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search shipment, PO, supplier or product..."
                        className="w-full bg-[#0B1118] border border-[#2A3036] rounded-lg pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                    />
                </div>

                {/* Warehouse filter */}
                <div className="relative w-full md:w-64">
                    <Warehouse
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none"
                    />

                    <select
                        value={filters.warehouseId}
                        onChange={(e) => handleWarehouseChange(e.target.value)}
                        className="w-full appearance-none bg-[#0B1118] border border-[#2A3036] rounded-lg pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                    >
                        <option value="">All Warehouses</option>

                        {warehouses.map((warehouse) => (
                            <option key={warehouse._id} value={warehouse._id}>
                                {warehouse.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Clear filters */}
                <button
                    type="button"
                    onClick={handleClearFilters}
                    disabled={!filters.search && !filters.warehouseId && !searchTerm}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#2A3036] text-sm text-[#94A3B8] hover:text-white hover:border-cyan-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <X size={16} />
                    Clear
                </button>

            </div>
        </div>
    );
};

export default ShipmentHistorySearchSection;
