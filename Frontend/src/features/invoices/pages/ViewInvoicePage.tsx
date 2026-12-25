
import { useParams, useNavigate } from "react-router-dom";
import type { IInvoice } from "../types/invoice";
import { useEffect, useState } from "react";
import axios from "axios";
import { getInvoice } from "../service/invoice";
import { ArrowLeft, Printer, FileText } from "lucide-react";

const ViewInvoicePage = () => {
    const { invoiceId } = useParams();
    const navigate = useNavigate();

    const [invoice, setInvoice] = useState<IInvoice | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch invoice
    useEffect(() => {
        const fetchInvoice = async () => {
            if (!invoiceId) {
                setLoading(false);
                return;
            }

            try {
                const response = await getInvoice(invoiceId);
                setInvoice(response.data.invoice);
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "error while fetching invoice",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchInvoice();
    }, [invoiceId]);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <div className="text-center py-20 text-[#94A3B8]">
                Loading invoice...
            </div>
        );
    }

    if (!invoice) {
        return (
            <div className="text-center py-20">
                <p className="text-slate-300 text-lg font-medium">
                    Invoice not found
                </p>
                <button
                    onClick={() => navigate("/invoices")}
                    className="text-cyan-400 mt-4 hover:text-cyan-300"
                >
                    Back to Invoices
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 print:hidden">

                <div>
                    <button
                        onClick={() => navigate("/invoices")}
                        className="flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white mb-3"
                    >
                        <ArrowLeft size={17} />
                        Back to Invoices
                    </button>

                    <h1 className="text-2xl font-semibold text-white">
                        Invoice Details
                    </h1>

                    <p className="text-sm text-[#94A3B8] mt-1">
                        View customer invoice information.
                    </p>
                </div>

                <button
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#0B1118] font-medium px-5 py-3 rounded-xl transition-colors"
                >
                    <Printer size={18} />
                    Print Invoice
                </button>

            </div>

            {/* Invoice */}
            <div className="bg-white text-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl print:shadow-none print:rounded-none">

                {/* Invoice heading */}
                <div className="flex flex-col sm:flex-row justify-between gap-6 border-b border-slate-200 pb-8">

                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <FileText size={30} className="text-cyan-600" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                StockFlow
                            </h2>
                        </div>

                        <p className="text-sm text-slate-500">
                            Inventory Management System
                        </p>
                    </div>

                    <div className="sm:text-right">
                        <h2 className="text-3xl font-bold tracking-wide text-slate-900">
                            INVOICE
                        </h2>

                        <p className="text-sm mt-2 text-slate-500">
                            Invoice Number
                        </p>

                        <p className="font-semibold text-cyan-700">
                            {invoice.invoiceId}
                        </p>

                        <p className="text-sm text-slate-500 mt-2">
                            Issued: {formatDate(invoice.createdAt)}
                        </p>
                    </div>

                </div>

                {/* Customer and order details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-b border-slate-200">

                    <div>
                        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-3">
                            Bill To
                        </h3>

                        <p className="font-semibold text-slate-900">
                            {invoice.customerName}
                        </p>

                        <p className="text-sm text-slate-600 mt-1">
                            {invoice.customerPhone}
                        </p>
                    </div>

                    <div className="sm:text-right">
                        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-3">
                            Order Details
                        </h3>

                        <p className="text-sm text-slate-600">
                            Order ID:
                            <span className="font-semibold text-slate-900 ml-2">
                                {invoice.orderId}
                            </span>
                        </p>

                        <p className="text-sm text-slate-600 mt-2">
                            Warehouse:
                            <span className="font-semibold text-slate-900 ml-2">
                                {invoice.warehouseId?.name ?? "N/A"}
                            </span>
                        </p>
                    </div>

                </div>

                {/* Invoice items */}
                <div className="py-8">

                    <h3 className="font-semibold text-slate-900 mb-4">
                        Invoice Items
                    </h3>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead>
                                <tr className="bg-slate-100 text-xs uppercase text-slate-500">
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3 text-center">Qty</th>
                                    <th className="px-4 py-3 text-right">Unit Price</th>
                                    <th className="px-4 py-3 text-right">Subtotal</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200">
                                {invoice.items.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-4 py-4 text-sm font-medium text-slate-800">
                                            {item.sku}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-center text-slate-600">
                                            {item.quantity}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-right text-slate-600">
                                            Rs. {Number(item.unitPrice).toLocaleString("en-PK")}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-right font-medium text-slate-800">
                                            Rs. {Number(item.subTotal).toLocaleString("en-PK")}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                </div>

                {/* Invoice summary */}
                <div className="flex justify-end border-t border-slate-200 pt-6">

                    <div className="w-full sm:w-72 space-y-3">

                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Subtotal</span>
                            <span>
                                Rs. {Number(invoice.subtotal).toLocaleString("en-PK")}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Discount</span>
                            <span>
                                - Rs. {Number(invoice.discount).toLocaleString("en-PK")}
                            </span>
                        </div>

                        <div className="flex justify-between border-t border-slate-200 pt-4 text-lg font-bold text-slate-900">
                            <span>Total</span>
                            <span className="text-cyan-700">
                                Rs. {Number(invoice.total).toLocaleString("en-PK")}
                            </span>
                        </div>

                    </div>

                </div>

                {/* Footer */}
                <div className="border-t border-slate-200 mt-10 pt-6 text-center">
                    <p className="text-sm font-medium text-slate-700">
                        Thank you for your business!
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        This is a computer-generated invoice.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default ViewInvoicePage;
