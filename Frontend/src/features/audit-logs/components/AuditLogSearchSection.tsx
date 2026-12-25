
import { useEffect, useState } from "react";
import { Search, RotateCcw } from "lucide-react";
import {
    AuditAction,
    AuditEntityType,
    type AuditLogFilters
} from "../types/auditLog";
import type { IUser } from "../../user/types/user";

interface props {
    filters: AuditLogFilters;
    onFilterChange: (filter: AuditLogFilters) => void;
    users: IUser[];
}

const AuditLogSearchSection = ({
    filters,
    onFilterChange,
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

    const handleFilterChange = (key: keyof AuditLogFilters, value: string | Date) => {
        onFilterChange({
            ...filters,
            [key]: value
        });
    };

    const clearFilters = () => {
        setSearchTerm("");

        onFilterChange({
            search: "",
            action: "",
            entityType: "",
            performedBy: "",
            date_range: ""
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-4 space-y-4">

            {/* Search */}
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by reason or entity ID..."
                    className="w-full bg-[#0B1118] border border-[#25313D] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

                {/* Action */}
                <select
                    value={filters.action}
                    onChange={(e) => handleFilterChange("action", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Actions</option>
                    {Object.values(AuditAction).map((action) => (
                        <option key={action} value={action}>
                            {action}
                        </option>
                    ))}
                </select>

                {/* Entity Type */}
                <select
                    value={filters.entityType}
                    onChange={(e) => handleFilterChange("entityType", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Modules</option>
                    {Object.values(AuditEntityType).map((entity) => (
                        <option key={entity} value={entity}>
                            {entity.replaceAll("_", " ")}
                        </option>
                    ))}
                </select>

                {/* Performed By */}
                <select
                    value={filters.performedBy}
                    onChange={(e) => handleFilterChange("performedBy", e.target.value)}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                >
                    <option value="">All Users</option>
                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.firstName} {user.lastName}
                        </option>
                    ))}
                </select>

                {/* Date */}
                <input
                    type="date"
                    value={
                        filters.date_range instanceof Date
                            ? filters.date_range.toISOString().split("T")[0]
                            : filters.date_range
                    }
                    onChange={(e) => handleFilterChange(
                        "date_range",
                        e.target.value ? new Date(e.target.value) : ""
                    )}
                    className="bg-[#0B1118] border border-[#25313D] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                />

            </div>

            {/* Clear Filters */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition"
                >
                    <RotateCcw size={15} />
                    Clear Filters
                </button>
            </div>

        </div>
    );
};

export default AuditLogSearchSection;
