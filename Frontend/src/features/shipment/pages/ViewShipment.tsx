import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { IIShipment } from "../types/shipment";
import axios from "axios";
import { getShipment } from "../service/shipment";
import { ArrowLeft, Package, Truck } from "lucide-react";

const ViewShipment = () => {
    const { shipmentId } = useParams();
    const navigate = useNavigate();

    const [shipment, setShipment] = useState<IIShipment | null>(null);
    const [loading, setLoading] = useState(true);

    // fetch shipment
    const fetchShipment = async () => {
        try {
            const response = await getShipment(shipmentId!);
            console.log("shipment ", response.data);
            setShipment(response.data);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching shipment", error.response?.data);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShipment();
    }, [shipmentId]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-60 text-slate-400">
                Loading shipment...
            </div>
        );
    }

    if (!shipment) {
        return (
            <div className="text-center py-16">
                <Package size={40} className="mx-auto text-slate-500 mb-3" />
                <h2 className="text-xl font-semibold text-white">Shipment not found</h2>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-4 text-cyan-400 hover:text-cyan-300"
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
                    className="p-2 rounded-lg border border-[#2A3036] text-slate-400 hover:text-white hover:bg-[#1A222B]"
                >
                    <ArrowLeft size={20} />
                </button>

                <div>
                    <h1 className="text-2xl font-semibold text-white">
                        Shipment Details
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        View shipment information and received products.
                    </p>
                </div>
            </div>

            {/* Shipment Information */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-5">
                    <Truck className="text-cyan-400" size={22} />
                    <h2 className="text-lg font-semibold text-white">
                        Shipment Information
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                        <p className="text-sm text-slate-400">Shipment Number</p>
                        <p className="text-white font-medium mt-1">
                            {shipment.shipmentNumber}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">Purchase Order</p>
                        <p className="text-white font-medium mt-1">
                            {shipment.purchaseOrderId}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">Supplier</p>
                        <p className="text-white font-medium mt-1">
                            {shipment.supplierId}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">Warehouse</p>
                        <p className="text-white font-medium mt-1">
                            {shipment.warehouseId}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">Received By</p>
                        <p className="text-white font-medium mt-1">
                            {shipment.receivedBy}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">Received At</p>
                        <p className="text-white font-medium mt-1">
                            {new Date(shipment.receivedAt).toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>

            {/* Shipment Items */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[#25313D]">
                    <h2 className="text-lg font-semibold text-white">
                        Received Products
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        Products included in this shipment.
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-[#0B1118] text-slate-400">
                            <tr>
                                <th className="px-5 py-4">Product</th>
                                <th className="px-5 py-4">Expected</th>
                                <th className="px-5 py-4">Received</th>
                                <th className="px-5 py-4">Damaged</th>
                                <th className="px-5 py-4">Missing</th>
                                <th className="px-5 py-4">Usable</th>
                                <th className="px-5 py-4">Note</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#25313D]">
                            {shipment.items.map((item, index) => (
                                <tr key={item.productId || index} className="text-slate-300">
                                    <td className="px-5 py-4 text-white font-medium">
                                        {item.productId}
                                    </td>
                                    <td className="px-5 py-4">{item.expectedQty}</td>
                                    <td className="px-5 py-4">{item.receivedQty}</td>
                                    <td className="px-5 py-4">{item.damagedQty}</td>
                                    <td className="px-5 py-4">{item.missingQty}</td>
                                    <td className="px-5 py-4 text-cyan-400 font-medium">
                                        {item.usableQty}
                                    </td>
                                    <td className="px-5 py-4">
                                        {item.note || "—"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {shipment.items.length === 0 && (
                    <p className="text-center text-slate-400 py-8">
                        No products found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default ViewShipment;