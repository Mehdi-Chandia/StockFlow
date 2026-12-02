
import { useEffect, useState } from "react";
import type { IPurchaseOrderList, PoFilters, POPagination, PurchaseOrderStatus
} from "../types/PurchaseOrder";
import { getPOs } from "../services/purchaseOrder";
import POStatusMenu, { type POAction } from "./PoStatusMenu";
import axios from "axios";
import { Eye, ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    filters: PoFilters;
    onPOAction: (po: IPurchaseOrderList, action: POAction) => void;
    onView: (po: IPurchaseOrderList) => void;
    updatedPO: {
        poId: string,
        status: PurchaseOrderStatus
    }
}

const PoListSection = ({
    page,
    setPage,
    filters,
    onPOAction,
    onView,
    updatedPO
}: Props) => {

    const [loading, setLoading] = useState(false);
    const [purchaseOrders, setPurchaseOrders] = useState<IPurchaseOrderList[]>([]);
    const [pagination, setPagination] = useState<POPagination | null>(null);

    const fetchPOs = async () => {
        setLoading(true);

        try {
            const res = await getPOs(filters, page, 7);
            console.log("POS", res.data);
            

            setPurchaseOrders(res.data.purchaseOrders ?? []);
            setPagination(res.data.pagination ?? null);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Error while fetching POs:", error.response?.data);
            } else {
                console.log("Unexpected error:", error);
            }

            setPurchaseOrders([]);
            setPagination(null);

        } finally {
            setLoading(false);
        }
    };

    // runs to fetch the POs
    useEffect(() => {
        fetchPOs();
    }, [page, filters.search, filters.warehouseId, filters.status]);

    // update the POs whenever PO status changes
    useEffect(() => {
        if (!updatedPO) return;
    setPurchaseOrders((current)=>
        current.map((po)=>
            po._id === updatedPO.poId ?
          {...po, status: updatedPO.status} :
          po
        )
    )
    }, [updatedPO])

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "DRAFT":
                return "bg-slate-500/10 text-slate-400 border-slate-500/20";

            case "PENDING":
                return "bg-amber-500/10 text-amber-400 border-amber-500/20";

            case "APPROVED":
                return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";

            case "RECEIVED":
                return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

            case "CANCELLED":
                return "bg-rose-500/10 text-rose-400 border-rose-500/20";

            default:
                return "bg-slate-500/10 text-slate-400 border-slate-500/20";
        }
    };

    const formatDate = (date?: Date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="w-full">

            <div className="overflow-x-auto rounded-xl border border-[#25313D] bg-[#111B25]">

                <table className="w-full min-w-[1000px] text-left">

                    <thead className="border-b border-[#25313D] bg-[#0B1118]">
                        <tr className="text-sm text-slate-400">
                            <th className="px-5 py-4">PO ID</th>
                            <th className="px-5 py-4">Supplier</th>
                            <th className="px-5 py-4">Warehouse</th>
                            <th className="px-5 py-4">Items</th>
                            <th className="px-5 py-4">Order Date</th>
                            <th className="px-5 py-4">Expected Delivery</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#25313D]">

                        {loading ? (
                            <tr>
                                <td colSpan={8} className="py-12 text-center text-slate-400">
                                    Loading purchase orders...
                                </td>
                            </tr>
                        ) : purchaseOrders.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="py-12 text-center text-slate-400">
                                    No purchase orders found.
                                </td>
                            </tr>
                        ) : (
                            purchaseOrders.map((po) => (

                                <tr
                                    key={po._id}
                                    className="text-sm text-slate-300 hover:bg-[#17232F] transition"
                                >
                                    <td className="px-5 py-4 font-medium text-cyan-400">
                                        {po.poId}
                                    </td>

                                    <td className="px-5 py-4">
                                        {po.supplierDetails?.name ?? "—"}
                                    </td>

                                    <td className="px-5 py-4">
                                        {po.warehouseDetails?.name ?? "—"}
                                    </td>

                                    <td className="px-5 py-4">
                                        {po.items.length}
                                    </td>

                                    <td className="px-5 py-4">
                                        {formatDate(po.createdAt)}
                                    </td>

                                    <td className="px-5 py-4">
                                        {formatDate(po.expectedAt)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(po.status)}`}>
                                            {po.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-center gap-2">

                                            <button
                                                type="button"
                                                onClick={() => onView(po)}
                                                title="View purchase order"
                                                className="rounded-lg p-2 text-slate-400 hover:bg-[#25313D] hover:text-cyan-400"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <POStatusMenu
                                                status={po.status}
                                                onAction={(action) => onPOAction(po, action)}
                                            />

                                        </div>
                                    </td>
                                </tr>

                            ))
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.totalRecords > 0 && (
                <div className="mt-5 flex items-center justify-between">

                    <p className="text-sm text-slate-400">
                        Page {pagination.currentPage} of {pagination.totalPages}
                        <span className="ml-2">
                            ({pagination.totalRecords} purchase orders)
                        </span>
                    </p>

                    <div className="flex items-center gap-2">

                        <button
                            disabled={!pagination.hasPrevPage || loading}
                            onClick={() => setPage((prev) => prev - 1)}
                            className="rounded-lg border border-[#25313D] p-2 text-slate-300 disabled:opacity-40 hover:bg-[#25313D]"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            disabled={!pagination.hasNextPage || loading}
                            onClick={() => setPage((prev) => prev + 1)}
                            className="rounded-lg border border-[#25313D] p-2 text-slate-300 disabled:opacity-40 hover:bg-[#25313D]"
                        >
                            <ChevronRight size={18} />
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
};

export default PoListSection;
