
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { IAuditLog } from "../types/auditLog";
import axios from "axios";
import { getAuditLog } from "../service/auditLog";
import { ArrowLeft, LoaderCircle } from "lucide-react";

const ViewAuditLogPage = () => {
    const { auditId } = useParams();
    const navigate = useNavigate();

    const [auditLog, setAuditLog] = useState<IAuditLog>();
    const [loading, setLoading] = useState(true);

    // Fetch audit log
    useEffect(() => {
        const fetchAuditLog = async () => {
            if (!auditId) {
                setLoading(false);
                return;
            }

            try {
                const response = await getAuditLog(auditId);
                console.log("audit log", response.data);

                setAuditLog(response.data);

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "Error while fetching audit log",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchAuditLog();
    }, [auditId]);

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

    const formatDate = (date?: Date) => {
        if (!date) return "-";

        return new Date(date).toLocaleString("en-PK", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20 text-slate-400">
                <LoaderCircle size={25} className="animate-spin mr-2" />
                Loading audit log...
            </div>
        );
    }

    if (!auditLog) {
        return (
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-8 text-center">
                <p className="text-slate-300 mb-4">Audit log not found.</p>

                <button
                    onClick={() => navigate("/audit-logs")}
                    className="text-cyan-400 hover:text-cyan-300 text-sm"
                >
                    Back to Audit Logs
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-semibold text-white">
                        Audit Log Details
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Review system activity and recorded changes.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/audit-logs")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#25313D] text-slate-300 hover:bg-[#17232F] transition"
                >
                    <ArrowLeft size={17} />
                    Back to Audit Logs
                </button>

            </div>

            {/* Basic Information */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5 space-y-5">

                <h2 className="text-white font-semibold">
                    Activity Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                    <div>
                        <p className="text-xs text-slate-500 mb-2">Action</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getActionStyle(auditLog.action)}`}>
                            {auditLog.action}
                        </span>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500 mb-1">Module</p>
                        <p className="text-sm text-white">
                            {auditLog.entityType.replaceAll("_", " ")}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500 mb-1">Entity ID</p>
                        <p className="text-sm text-white break-all">
                            {auditLog.entityId}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500 mb-1">Performed By</p>
                        <p className="text-sm text-white">
                            {typeof auditLog.performedBy === "object"
                                ? `${auditLog.performedBy.firstName} ${auditLog.performedBy.lastName}`
                                : auditLog.performedBy}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500 mb-1">Date & Time</p>
                        <p className="text-sm text-white">
                            {formatDate(auditLog.createdAt)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500 mb-1">Audit Log ID</p>
                        <p className="text-sm text-white break-all">
                            {auditLog._id}
                        </p>
                    </div>

                </div>

                <div className="border-t border-[#25313D] pt-4">
                    <p className="text-xs text-slate-500 mb-2">Reason</p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        {auditLog.reason}
                    </p>
                </div>

            </div>

            {/* Changes */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5 space-y-4">

                <h2 className="text-white font-semibold">
                    Recorded Changes
                </h2>

                {!auditLog.changes || Object.keys(auditLog.changes).length === 0 ? (
                    <p className="text-sm text-slate-400">
                        No changes were recorded for this activity.
                    </p>
                ) : (
                    <div className="space-y-4">

                        {Object.entries(auditLog.changes).map(([field, change]) => (
                            <div
                                key={field}
                                className="border border-[#25313D] rounded-lg p-4"
                            >
                                <h3 className="text-sm font-medium text-white mb-3 capitalize">
                                    {field.replaceAll("_", " ")}
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                                    <div className="bg-[#0B1118] rounded-lg p-3">
                                        <p className="text-xs text-red-400 mb-2">
                                            Old Value
                                        </p>

                                        <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
                                            {JSON.stringify(change.old ?? null, null, 2)}
                                        </pre>
                                    </div>

                                    <div className="bg-[#0B1118] rounded-lg p-3">
                                        <p className="text-xs text-emerald-400 mb-2">
                                            New Value
                                        </p>

                                        <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
                                            {JSON.stringify(change.new ?? null, null, 2)}
                                        </pre>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
};

export default ViewAuditLogPage;
