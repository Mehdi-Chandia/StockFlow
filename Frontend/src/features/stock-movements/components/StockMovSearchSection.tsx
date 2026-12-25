
import { useEffect, useState } from "react";
import type { IUser } from "../../user/types/user";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import {
    StockMovementReason,
    StockMovementType,
    type StockMovFilters
} from "../types/stockMovement";

interface props {
    filters: StockMovFilters;
    onFilterChange: (filter: StockMovFilters) => void;
    warehouses: WarehouseI[];
    users: IUser[];
}

const StockMovSearchSection = ({
    filters,
    onFilterChange,
    warehouses,
    users
}: props) => {

    const [searchTerm, setSearchTerm] = useState(filters.search);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== filters.search) {
                onFilterChange({
                    ...filters,
                    search: searchTerm
                });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleFilterChange = (key: keyof StockMovFilters, value: string | Date) => {
        onFilterChange({
            ...filters,
            [key]: value
        });
    };

    const clearFilters = () => {
        setSearchTerm("");

        onFilterChange({
            search: "",
            warehouseId: "",
            reason: "",
            performedBy: "",
            type: "",
            date_range: ""
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-4 space-y-4">

            {/* Search */}
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search product name or SKU..."
                className="w-full bg-[#0B1118] border border-[#25313D] rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
            />

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

                {/* Movement Type */}
                <select
                    value={filters.type}
                    onChange={(e) => handleFilterChange("type", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                >
                    <option value="">All Types</option>
                    {Object.values(StockMovementType).map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>

                {/* Reason */}
                <select
                    value={filters.reason}
                    onChange={(e) => handleFilterChange("reason", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                >
                    <option value="">All Reasons</option>
                    {Object.values(StockMovementReason).map(reason => (
                        <option key={reason} value={reason}>
                            {reason.replaceAll("_", " ")}
                        </option>
                    ))}
                </select>

                {/* Warehouse */}
                <select
                    value={filters.warehouseId}
                    onChange={(e) => handleFilterChange("warehouseId", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                >
                    <option value="">All Warehouses</option>
                    {warehouses.map(warehouse => (
                        <option key={warehouse._id} value={warehouse._id}>
                            {warehouse.name}
                        </option>
                    ))}
                </select>

                {/* Performed By */}
                <select
                    value={filters.performedBy}
                    onChange={(e) => handleFilterChange("performedBy", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                >
                    <option value="">All Users</option>
                    {users.map(user => (
                        <option key={user._id} value={user._id}>
                            {user.firstName} {user.lastName}
                        </option>
                    ))}
                </select>

                {/* Date */}
                <input
                    type="date"
                    value={filters.date_range instanceof Date
                        ? filters.date_range.toISOString().split("T")[0]
                        : filters.date_range}
                    onChange={(e) => handleFilterChange(
                        "date_range",
                        e.target.value ? new Date(e.target.value) : ""
                    )}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                />

            </div>

            {/* Clear */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm text-slate-400 hover:text-cyan-400 transition"
                >
                    Clear Filters
                </button>
            </div>

        </div>
    );
};

export default StockMovSearchSection;
