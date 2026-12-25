
import { useEffect, useState } from "react";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import { UserRole, UserStatus, type UserFilters } from "../types/user";
import { Search, RotateCcw } from "lucide-react";

interface props {
    filters: UserFilters;
    onFilterChange: (filter: Partial<UserFilters>) => void;
    warehouses: WarehouseI[];
}

const UserSearchSection = ({
    filters,
    onFilterChange,
    warehouses
}: props) => {

    const [searchTerm, setSearchTerm] = useState(filters.search);

    // Keep search input synchronized when filters are reset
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
    }, [searchTerm, filters.search]);

    const handleReset = () => {
        setSearchTerm("");

        onFilterChange({
            search: "",
            warehouseId: "",
            status: "",
            role: ""
        });
    };

    const formatLabel = (value: string) =>
        value
            .toLowerCase()
            .replace(/_/g, " ")
            .replace(/\b\w/g, char => char.toUpperCase());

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
                    placeholder="Search by name, email or phone..."
                    className="w-full bg-[#0B1118] border border-[#25313D] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                {/* Role */}
                <select
                    value={filters.role}
                    onChange={(e) =>
                        onFilterChange({ role: e.target.value as UserRole | "" })
                    }
                    className="bg-[#0B1118] border border-[#25313D] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Roles</option>

                    {Object.values(UserRole).map((role) => (
                        <option key={role} value={role}>
                            {formatLabel(role)}
                        </option>
                    ))}
                </select>

                {/* Status */}
                <select
                    value={filters.status}
                    onChange={(e) =>
                        onFilterChange({ status: e.target.value as UserStatus | "" })
                    }
                    className="bg-[#0B1118] border border-[#25313D] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Status</option>

                    {Object.values(UserStatus).map((status) => (
                        <option key={status} value={status}>
                            {formatLabel(status)}
                        </option>
                    ))}
                </select>

                {/* Warehouse */}
                <select
                    value={filters.warehouseId}
                    onChange={(e) =>
                        onFilterChange({ warehouseId: e.target.value })
                    }
                    className="bg-[#0B1118] border border-[#25313D] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Warehouses</option>

                    {warehouses.map((warehouse) => (
                        <option key={warehouse._id} value={warehouse._id}>
                            {warehouse.name}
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

export default UserSearchSection;
