
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { filters } from "../types/shipment";
import type { IPurchaseOrder, POPagination } from "../../purchaseOrder/types/PurchaseOrder";
import axios from "axios";
import { getPOsForShipment } from "../service/shipment";
import {
    Package,
    CalendarDays,
    Warehouse,
    Truck,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

interface props {
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    filters: filters;
}

const PendingPOList = ({ page, setPage, filters }: props) => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [POs, setPOs] = useState<IPurchaseOrder[]>([]);
    const [pagination, setPagination] = useState<POPagination | null>(null);

    // fetch POs
    const fetchPOs = async () => {
        try {
            setLoading(true);

            const response = await getPOsForShipment(filters, page, 7);

            console.log("POs for shipment", response.data.purchaseOrders);

            setPOs(response.data.purchaseOrders);
            setPagination(response.data.pagination);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching POs", error.response?.data);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPOs();
    }, [filters, page]);

    if (loading) {
        return (
            <div className="text-center py-12 text-slate-400">
                Loading pending purchase orders...
            </div>
        );
    }

    if (POs.length === 0) {
        return (
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl py-12 text-center">
                <Package size={40} className="mx-auto text-slate-500 mb-3" />
                <h3 className="text-white font-medium">No Pending Receipts</h3>
                <p className="text-sm text-slate-400 mt-1">
                    There are no approved purchase orders waiting for receipt.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">

            {POs.map((po) => (

                <div
                    key={po._id}
                    className="bg-[#111B25] border border-[#25313D] rounded-xl p-5 space-y-4"
                >

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <h3 className="text-lg font-semibold text-white">
                                {po.poId}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">
                                Purchase Order
                            </p>
                        </div>

                        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs w-fit">
                            APPROVED
                        </span>
                    </div>

                    {/* PO Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        <div className="flex gap-3">
                            <Truck size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Supplier</p>
                                <p className="text-sm text-white mt-1">
                                    {po.supplierDetails?.name || "Supplier details unavailable"}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Warehouse size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Warehouse</p>
                                <p className="text-sm text-white mt-1">
                                    {po.warehouseDetails?.name || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <CalendarDays size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Expected Date</p>
                                <p className="text-sm text-white mt-1">
                                    {po.expectedAt
                                        ? new Date(po.expectedAt).toLocaleDateString()
                                        : "Not specified"}
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Products */}
                    <div className="border-t border-[#25313D] pt-4">
                        <div className="flex items-center gap-2 mb-3">
                            <Package size={17} className="text-cyan-400" />
                            <h4 className="text-sm font-medium text-white">
                                Ordered Products ({po.items.length})
                            </h4>
                        </div>

                        <div className="space-y-2">
                            {po.items.map((item, index) => {

                                const product = po.productDetails?.find(
                                    (product) => product._id === item.productId
                                );

                                return (
                                    <div
                                        key={item._id || index}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0B1118] rounded-lg p-3"
                                    >
                                        <div>
                                            <p className="text-sm text-white">
                                                {product?.name || "Unknown Product"}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {product?.sku || "No SKU"}
                                            </p>
                                        </div>

                                        <p className="text-sm text-slate-300">
                                            Expected Quantity:{" "}
                                            <span className="text-cyan-400 font-medium">
                                                {item.quantity}
                                            </span>
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Receive Button */}
                    <div className="flex justify-end border-t border-[#25313D] pt-4">
                        <button
                            onClick={() => navigate(`/shipments/receive/${po._id}`)}
                            className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#0B1118] font-medium text-sm px-4 py-2.5 rounded-lg transition-colors"
                        >
                            <Package size={17} />
                            Receive PO
                        </button>
                    </div>

                </div>
            ))}

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-between pt-3">

                    <p className="text-sm text-slate-400">
                        Page {page} of {pagination.totalPages}
                    </p>

                    <div className="flex gap-2">
                        <button
                            disabled={!pagination.hasPrevPage}
                            onClick={() => setPage(prev => prev - 1)}
                            className="p-2 rounded-lg border border-[#2A3036] text-slate-300 disabled:opacity-40"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            disabled={!pagination.hasNextPage}
                            onClick={() => setPage(prev => prev + 1)}
                            className="p-2 rounded-lg border border-[#2A3036] text-slate-300 disabled:opacity-40"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
};

export default PendingPOList;
