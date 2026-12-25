
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AuditLogFilters, IAuditLog } from "../types/auditLog";
import type { Pagination } from "../../../types/globalTypes";
import axios from "axios";
import { listAuditLogs } from "../service/auditLog";
import { Eye, LoaderCircle } from "lucide-react";

interface props {
    page: number;
    filters: AuditLogFilters;
    setPage: React.Dispatch<React.SetStateAction<number>>;
}

const ListAuditLogs = ({ page, setPage, filters }: props) => {
    const navigate = useNavigate();

    const [auditLogs, setAuditLogs] = useState<IAuditLog[]>([]);
    const [pagination, setPagination] = useState<Pagination>();
    const [loading, setLoading] = useState(true);

    // Fetch audit logs
    useEffect(() => {
        const fetchAuditLogs = async () => {
            setLoading(true);

            try {
                const response = await listAuditLogs(filters, page, 7);

                setAuditLogs(response.data.audits);
                setPagination(response.data.pagination);

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "Error while fetching audit logs",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchAuditLogs();
    }, [filters, page]);

    // Action badge styling
    const getActionStyle = (action: string) => {
        switch (action) {
            case "CREATE":
            case "UNBLOCK":
                return "bg-emerald-500/10 text-emerald-400";

            case "UPDATE":
                return "bg-cyan-500/10 text-cyan-400";

            case "DELETE":
            case "BLOCK":
                return "bg-red-500/10 text-red-400";

            case "CANCEL":
                return "bg-amber-500/10 text-amber-400";

            default:
                return "bg-slate-500/10 text-slate-400";
        }
    };

    // Format date
    const formatDate = (date?: Date) => {
        if (!date) return "-";

        return new Date(date).toLocaleString("en-PK", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl overflow-hidden">

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">

                    <thead className="bg-[#0B1118] text-slate-400">
                        <tr>
                            <th className="px-5 py-4 font-medium">User</th>
                            <th className="px-5 py-4 font-medium">Action</th>
                            <th className="px-5 py-4 font-medium">Module</th>
                            <th className="px-5 py-4 font-medium">Reason</th>
                            <th className="px-5 py-4 font-medium">Date & Time</th>
                            <th className="px-5 py-4 font-medium text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#25313D]">

                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-slate-400">
                                    <LoaderCircle
                                        className="animate-spin mx-auto mb-2"
                                        size={22}
                                    />
                                    Loading audit logs...
                                </td>
                            </tr>
                        ) : auditLogs.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-slate-400">
                                    No audit logs found.
                                </td>
                            </tr>
                        ) : (
                            auditLogs.map((log) => (
                                <tr
                                    key={log._id}
                                    className="hover:bg-[#17232F] transition"
                                >
                                    {/* User */}
                                    <td className="px-5 py-4">
                                        <p className="text-white font-medium">
                                            {typeof log.performedBy === "object"
                                                ? `${log.performedBy.firstName} ${log.performedBy.lastName}`
                                                : "Unknown User"}
                                        </p>
                                    </td>

                                    {/* Action */}
                                    <td className="px-5 py-4">
                                        <span
                                            className={`px-2.5 py-1 rounded-full text-xs font-medium ${getActionStyle(log.action)}`}
                                        >
                                            {log.action}
                                        </span>
                                    </td>

                                    {/* Module */}
                                    <td className="px-5 py-4 text-slate-300 whitespace-nowrap">
                                        {log.entityType.replaceAll("_", " ")}
                                    </td>

                                    {/* Reason */}
                                    <td className="px-5 py-4 text-slate-300 max-w-xs">
                                        <p className="truncate" title={log.reason}>
                                            {log.reason}
                                        </p>
                                    </td>

                                    {/* Date */}
                                    <td className="px-5 py-4 text-slate-400 whitespace-nowrap">
                                        {formatDate(log.createdAt)}
                                    </td>

                                    {/* Actions */}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/audit-logs/${log._id}`)}
                                                title="View Audit Log"
                                                className="p-2 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition"
                                            >
                                                <Eye size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {!loading && pagination && pagination.totalPages > 0 && (
                <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-[#25313D]">

                    <p className="text-sm text-slate-400">
                        Showing page {pagination.currentPage} of {pagination.totalPages}
                    </p>

                    <div className="flex gap-2">
                        <button
                            disabled={!pagination.hasPrevPage}
                            onClick={() => setPage(prev => prev - 1)}
                            className="px-3 py-1.5 text-sm rounded-lg border border-[#25313D] text-slate-300 hover:bg-[#17232F] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <button
                            disabled={!pagination.hasNextPage}
                            onClick={() => setPage(prev => prev + 1)}
                            className="px-3 py-1.5 text-sm rounded-lg border border-[#25313D] text-slate-300 hover:bg-[#17232F] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
};

export default ListAuditLogs;
