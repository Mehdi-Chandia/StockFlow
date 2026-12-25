import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import axios from "axios";

import type { IOrder } from "../types/order";
import { getOrder } from "../service/order";

const ViewOrderPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState<IOrder | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch order
    const fetchOrder = async () => {
        if (!orderId) {
            setError("Order ID not found");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await getOrder(orderId);
            setOrder(response.data.order);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Error fetching order details", error.response?.data);
                setError(
                    error.response?.data?.message ||
                    "Error while fetching order details"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [orderId]);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "DELIVERED":
                return "bg-emerald-500/10 text-emerald-400";

            case "CANCELLED":
                return "bg-red-500/10 text-red-400";

            default:
                return "bg-amber-500/10 text-amber-400";
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-20 text-slate-400">
                Loading order details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center">
                <p className="text-red-400">
                    {error || "Order not found"}
                </p>

                <button
                    onClick={() => navigate("/orders")}
                    className="mt-4 text-sm text-cyan-400 hover:underline"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <button
                        onClick={() => navigate("/orders")}
                        className="mb-3 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                    >
                        <ArrowLeft size={16} />
                        Back to Orders
                    </button>

                    <h1 className="text-2xl font-semibold text-white">
                        Order Details
                    </h1>

                    <p className="mt-1 text-sm text-slate-400">
                        Order ID: {order.orderId}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${getStatusStyle(order.status)}`}>
                        {order.status}
                    </span>

                    {/* View Invoice */}
                    <button
                        onClick={() => navigate(`/invoices/order/${order._id}`)}
                        className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-600"
                    >
                        <FileText size={16} />
                        View Invoice
                    </button>
                </div>

            </div>

            {/* Customer Details */}
            <div className="rounded-xl border border-[#25313D] bg-[#111B25] p-5">

                <h2 className="mb-5 font-semibold text-white">
                    Customer Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <p className="text-xs text-slate-400">Customer Name</p>
                        <p className="mt-1 text-sm font-medium text-white">
                            {order.customerName}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400">Phone Number</p>
                        <p className="mt-1 text-sm font-medium text-white">
                            {order.customerPhone}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400">Warehouse</p>
                        <p className="mt-1 text-sm font-medium text-white">
                            {typeof order.warehouseId === "object"
                                ? order.warehouseId.name
                                : "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400">Sales Manager</p>
                        <p className="mt-1 text-sm font-medium text-white">
                            {order.managerDetails?.name || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400">Order Date</p>
                        <p className="mt-1 text-sm font-medium text-white">
                            {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                </div>
            </div>

            {/* Products */}
            <div className="rounded-xl border border-[#25313D] bg-[#111B25] p-5">

                <h2 className="mb-5 font-semibold text-white">
                    Ordered Products
                </h2>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead>
                            <tr className="border-b border-[#25313D] text-xs text-slate-400">
                                <th className="pb-3 font-medium">Product</th>
                                <th className="pb-3 font-medium">SKU</th>
                                <th className="pb-3 font-medium">Unit Price</th>
                                <th className="pb-3 font-medium">Quantity</th>
                                <th className="pb-3 text-right font-medium">Subtotal</th>
                            </tr>
                        </thead>

                        <tbody>
                            {order.orderItems.map((item, index) => (
                                <tr
                                    key={item._id || index}
                                    className="border-b border-[#25313D] last:border-0"
                                >
                                    <td className="py-4 font-medium text-white">
                                        {typeof item.productId === "object"
                                            ? item.productId.name
                                            : "Product"}
                                    </td>

                                    <td className="py-4 text-slate-400">
                                        {item.sku}
                                    </td>

                                    <td className="py-4 text-slate-300">
                                        Rs. {item.unitPrice.toLocaleString()}
                                    </td>

                                    <td className="py-4 text-slate-300">
                                        {item.quantity}
                                    </td>

                                    <td className="py-4 text-right font-medium text-white">
                                        Rs. {item.subTotal.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

            {/* Order Summary */}
            <div className="flex justify-end">
                <div className="w-full max-w-sm rounded-xl border border-[#25313D] bg-[#111B25] p-5">

                    <h2 className="mb-5 font-semibold text-white">
                        Order Summary
                    </h2>

                    <div className="space-y-3 text-sm">

                        <div className="flex justify-between text-slate-400">
                            <span>Subtotal</span>
                            <span>Rs. {order.subtotal.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between text-slate-400">
                            <span>Discount</span>
                            <span>Rs. {order.discount.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between border-t border-[#25313D] pt-3 text-base font-semibold text-white">
                            <span>Total</span>
                            <span>Rs. {order.total.toLocaleString()}</span>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
};

export default ViewOrderPage;