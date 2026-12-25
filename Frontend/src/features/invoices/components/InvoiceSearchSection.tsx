
import { useEffect, useState } from "react";
import type { InvoiceFilters } from "../types/invoice";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import type { IUser } from "../../user/types/user";
import { Search, Filter, RotateCcw } from "lucide-react";

interface props {
    filters: InvoiceFilters;
    onFilterChange: (filter: Partial<InvoiceFilters>) => void;
    warehouses: WarehouseI[];
    managers: IUser[];
}

const InvoiceSearchSection = ({
    filters,
    onFilterChange,
    managers,
    warehouses
}: props) => {

    const [searchTerm, setSearchTerm] = useState(filters.search);

    // Sync local search when filters are reset externally
    useEffect(() => {
        setSearchTerm(filters.search);
    }, [filters.search]);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== filters.search) {
                onFilterChange({ search: searchTerm });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm, filters.search, onFilterChange]);

    const handleReset = () => {
        setSearchTerm("");
        onFilterChange({
            search: "",
            warehouseId: "",
            issuedBy: "",
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-2xl p-5 space-y-4">

            {/* Search */}
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                />

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by invoice ID or order ID..."
                    className="w-full bg-[#0B1118] border border-[#25313D] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                {/* Warehouse */}
                <select
                    value={filters.warehouseId}
                    onChange={(e) =>
                        onFilterChange({ warehouseId: e.target.value })
                    }
                    className="bg-[#0B1118] border border-[#25313D] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Warehouses</option>

                    {warehouses?.map((warehouse) => (
                        <option key={warehouse._id} value={warehouse._id}>
                            {warehouse.name}
                        </option>
                    ))}
                </select>

                {/* Issued By */}
                <select
                    value={filters.issuedBy}
                    onChange={(e) =>
                        onFilterChange({ issuedBy: e.target.value })
                    }
                    className="bg-[#0B1118] border border-[#25313D] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Users</option>

                    {managers.map((manager) => (
                        <option key={manager._id} value={manager._id}>
                            {manager.firstName}-{manager.lastName}
                        </option>
                    ))}
                </select>

                {/* Reset */}
                <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-2 bg-[#25313D] hover:bg-[#344454] text-slate-300 rounded-xl px-4 py-3 text-sm transition-colors"
                >
                    <RotateCcw size={16} />
                    Reset Filters
                </button>

            </div>
        </div>
    );
};

export default InvoiceSearchSection;
