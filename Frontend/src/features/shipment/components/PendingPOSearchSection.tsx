
import { useEffect, useState } from "react";
import { Search, X, Warehouse } from "lucide-react";
import type { filters } from "../types/shipment";

interface WarehouseOption {
    _id: string;
    name: string;
}

interface props {
    filters: filters;
    onFilterChange: (filter: Partial<filters>) => void;
    warehouses: WarehouseOption[];
}

const PendingPOSearchSection = ({
    filters,
    onFilterChange,
    warehouses
}: props) => {

    const [searchTerm, setSearchTerm] = useState(filters.search);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            onFilterChange({ search: searchTerm });
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Clear filters
    const handleClear = () => {
        setSearchTerm("");
        onFilterChange({
            search: "",
            warehouseId: ""
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Search */}
                <div>
                    <label className="text-sm text-slate-300 mb-2 block">
                        Search Purchase Orders
                    </label>

                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search PO, supplier, product or SKU..."
                            className="w-full bg-[#0B1118] border border-[#2A3036] rounded-lg py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-cyan-500"
                        />
                    </div>
                </div>

                {/* Warehouse Filter */}
                <div>
                    <label className="text-sm text-slate-300 mb-2 block">
                        Warehouse
                    </label>

                    <div className="relative">
                        <Warehouse
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <select
                            value={filters.warehouseId}
                            onChange={(e) =>
                                onFilterChange({ warehouseId: e.target.value })
                            }
                            className="w-full bg-[#0B1118] border border-[#2A3036] rounded-lg py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-cyan-500"
                        >
                            <option value="">All Warehouses</option>

                            {warehouses.map((warehouse) => (
                                <option key={warehouse._id} value={warehouse._id}>
                                    {warehouse.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Clear Filters */}
            {(filters.search || filters.warehouseId) && (
                <div className="flex justify-end mt-3">
                    <button
                        type="button"
                        onClick={handleClear}
                        className="flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300"
                    >
                        <X size={15} />
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default PendingPOSearchSection;
