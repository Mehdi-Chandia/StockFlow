
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { IPurchaseOrder } from "../../purchaseOrder/types/PurchaseOrder";
import axios from "axios";
import { getPO } from "../../purchaseOrder/services/purchaseOrder";
import { receiveShipment } from "../service/shipment";
import { ArrowLeft, Package, Truck, Warehouse, CalendarDays, CheckCircle
} from "lucide-react";

interface ReceiveItem {
    productId: string;
    receivedQty: number;
    damagedQty: number;
    note: string;
}

const getLocalDateTime = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

const ReceiveShipmentPage = () => {
    const { poId } = useParams();
    const navigate = useNavigate();

    const [PO, setPO] = useState<IPurchaseOrder | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [items, setItems] = useState<ReceiveItem[]>([]);
    const [receivedAt, setReceivedAt] = useState(getLocalDateTime());

    // Fetch PO
    const fetchPO = async () => {
        if (!poId) {
            setLoading(false);
            return;
        }

        try {
            const res = await getPO(poId);

            console.log("PO", res.data);

            const po = res.data;
            setPO(po);

            // Initialize receiving fields for every PO item
            setItems(
                po.items.map((item: any) => ({
                    productId: item.productId,
                    receivedQty: 0,
                    damagedQty: 0,
                    note: ""
                }))
            );

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching PO", error.response?.data);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPO();
    }, [poId]);

    // Update an individual item
    const handleItemChange = (
        index: number,
        field: keyof ReceiveItem,
        value: string | number
    ) => {
        setItems(prev =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    // Submit shipment
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!PO) return;

        // Validate quantities
        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            if (item.receivedQty < 0 || item.damagedQty < 0) {
                alert("Quantities cannot be negative.");
                return;
            }

            if (item.damagedQty > item.receivedQty) {
                alert("Damaged quantity cannot exceed received quantity.");
                return;
            }
        }

        try {
            setSubmitting(true);

            const data = {
                purchaseOrderId: PO._id!,
                items,
                receivedAt: new Date(receivedAt).toISOString()
            };

            const response = await receiveShipment(data);

            console.log("Shipment received", response);

            navigate("/shipments");

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log(
                    "error while receiving shipment",
                    error.response?.data
                );
                alert(error.response?.data?.message || "Failed to receive shipment.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-16 text-slate-400">
                Loading purchase order...
            </div>
        );
    }

    if (!PO) {
        return (
            <div className="text-center py-16">
                <Package size={40} className="mx-auto text-slate-500 mb-3" />
                <h2 className="text-white text-lg font-semibold">
                    Purchase Order Not Found
                </h2>
                <button
                    onClick={() => navigate(-1)}
                    className="text-cyan-400 mt-4"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-lg border border-[#2A3036] text-slate-400 hover:text-white"
                >
                    <ArrowLeft size={20} />
                </button>

                <div>
                    <h1 className="text-2xl font-semibold text-white">
                        Receive Shipment
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Record received and damaged quantities for this purchase order.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* PO Information */}
                <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">

                    <h2 className="text-lg font-semibold text-white mb-5">
                        Purchase Order Information
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <div>
                            <p className="text-xs text-slate-400">PO Number</p>
                            <p className="text-white font-medium mt-1">
                                {PO.poId}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Truck size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Supplier</p>
                                <p className="text-white mt-1">
                                    {PO.supplierDetails?.name || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Warehouse size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Warehouse</p>
                                <p className="text-white mt-1">
                                    {PO.warehouseDetails?.name || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <CalendarDays size={18} className="text-cyan-400 mt-1" />
                            <div>
                                <p className="text-xs text-slate-400">Expected Date</p>
                                <p className="text-white mt-1">
                                    {PO.expectedAt
                                        ? new Date(PO.expectedAt).toLocaleDateString()
                                        : "N/A"}
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-slate-400">Total Products</p>
                            <p className="text-white font-medium mt-1">
                                {PO.items.length}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-400">Status</p>
                            <p className="text-amber-400 font-medium mt-1">
                                {PO.status}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Products */}
                <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">

                    <div className="flex items-center gap-2 mb-5">
                        <Package className="text-cyan-400" size={20} />
                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Receive Products
                            </h2>
                            <p className="text-xs text-slate-400 mt-1">
                                Enter received and damaged quantities for each product.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">

                        {PO.items.map((item, index) => {

                            const product = PO.productDetails?.find(
                                product => product._id === item.productId
                            );

                            return (
                                <div
                                    key={item._id || item.productId}
                                    className="bg-[#0B1118] border border-[#25313D] rounded-lg p-4 space-y-4"
                                >

                                    {/* Product details */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <div>
                                            <h3 className="text-white font-medium">
                                                {product?.name || "Unknown Product"}
                                            </h3>
                                            <p className="text-xs text-slate-400 mt-1">
                                                SKU: {product?.sku || "N/A"}
                                            </p>
                                        </div>

                                        <div className="text-sm">
                                            <span className="text-slate-400">
                                                Expected Quantity:{" "}
                                            </span>
                                            <span className="text-cyan-400 font-semibold">
                                                {item.quantity}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Receiving inputs */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                        <div>
                                            <label className="block text-xs text-slate-400 mb-2">
                                                Received Quantity
                                            </label>

                                            <input
                                                type="number"
                                                min="0"
                                                required
                                                value={items[index]?.receivedQty ?? 0}
                                                onChange={e =>
                                                    handleItemChange(
                                                        index,
                                                        "receivedQty",
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="w-full bg-[#111B25] border border-[#2A3036] rounded-lg p-2.5 text-white outline-none focus:border-cyan-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs text-slate-400 mb-2">
                                                Damaged Quantity
                                            </label>

                                            <input
                                                type="number"
                                                min="0"
                                                required
                                                value={items[index]?.damagedQty ?? 0}
                                                onChange={e =>
                                                    handleItemChange(
                                                        index,
                                                        "damagedQty",
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="w-full bg-[#111B25] border border-[#2A3036] rounded-lg p-2.5 text-white outline-none focus:border-cyan-500"
                                            />
                                        </div>

                                    </div>

                                    {/* Note */}
                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2">
                                            Note
                                        </label>

                                        <textarea
                                            rows={2}
                                            value={items[index]?.note ?? ""}
                                            onChange={e =>
                                                handleItemChange(
                                                    index,
                                                    "note",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Optional note about this product..."
                                            className="w-full bg-[#111B25] border border-[#2A3036] rounded-lg p-3 text-sm text-white outline-none focus:border-cyan-500 resize-none"
                                        />
                                    </div>

                                </div>
                            );
                        })}

                    </div>
                </div>

                {/* Received At */}
                <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">

                    <h2 className="text-lg font-semibold text-white mb-4">
                        Receipt Information
                    </h2>

                    <div className="max-w-md">
                        <label className="block text-sm text-slate-300 mb-2">
                            Received At
                        </label>

                        <input
                            type="datetime-local"
                            required
                            value={receivedAt}
                            onChange={e => setReceivedAt(e.target.value)}
                            className="w-full bg-[#0B1118] border border-[#2A3036] rounded-lg p-3 text-white outline-none focus:border-cyan-500"
                        />
                    </div>

                </div>

                {/* Submit */}
                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-5 py-2.5 rounded-lg border border-[#2A3036] text-slate-300 hover:bg-[#1A222B]"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[#0B1118] font-medium disabled:opacity-50"
                    >
                        <CheckCircle size={18} />
                        {submitting ? "Receiving..." : "Confirm Receipt"}
                    </button>
                </div>

            </form>
        </div>
    );
};

export default ReceiveShipmentPage;
