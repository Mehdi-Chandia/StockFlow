
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { IInvoice, InvoiceFilters } from "../types/invoice";
import type { Pagination } from "../../../types/globalTypes";
import axios from "axios";
import { getInvoices } from "../service/invoice";
import { Eye, FileText } from "lucide-react";

interface props {
    page: number;
    filters: InvoiceFilters;
    setPage: React.Dispatch<React.SetStateAction<number>>;
}

const ListInvoiceSection = ({ page, setPage, filters }: props) => {

    const navigate = useNavigate();

    const [invoices, setInvoices] = useState<IInvoice[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInvoices = async () => {
            setLoading(true);

            try {
                const response = await getInvoices(filters, page, 7);

                console.log("invoices", response.data);

                setInvoices(response.data.invoices);
                setPagination(response.data.pagination);

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "error while fetching invoices",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchInvoices();
    }, [filters, page]);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-PK", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-2xl overflow-hidden">

            {/* Table */}
            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-[#0B1118] border-b border-[#25313D]">
                        <tr>
                            {[
                                "Invoice ID",
                                "Order ID",
                                "Customer",
                                "Warehouse",
                                "Total",
                                "Issued Date",
                                "Action"
                            ].map((heading) => (
                                <th
                                    key={heading}
                                    className="px-5 py-4 text-xs font-semibold text-[#94A3B8] uppercase tracking-wider whitespace-nowrap"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#25313D]">

                        {loading ? (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="text-center py-10 text-[#94A3B8]"
                                >
                                    Loading invoices...
                                </td>
                            </tr>
                        ) : invoices.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="py-14 text-center">
                                    <FileText
                                        size={35}
                                        className="mx-auto mb-3 text-[#64748B]"
                                    />
                                    <p className="text-slate-300 font-medium">
                                        No invoices found
                                    </p>
                                    <p className="text-sm text-[#94A3B8] mt-1">
                                        Try changing your search or filters.
                                    </p>
                                </td>
                            </tr>
                        ) : (
                            invoices.map((invoice) => (
                                <tr
                                    key={invoice._id}
                                    className="hover:bg-[#182431] transition-colors"
                                >

                                    <td className="px-5 py-4 text-sm font-medium text-cyan-400 whitespace-nowrap">
                                        {invoice.invoiceId}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-300 whitespace-nowrap">
                                        {invoice.orderId}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-300 whitespace-nowrap">
                                        {invoice.customerName}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-300 whitespace-nowrap">
                                        {invoice.warehouseId?.name ?? "N/A"}
                                    </td>

                                    <td className="px-5 py-4 text-sm font-medium text-white whitespace-nowrap">
                                        Rs. {Number(invoice.total).toLocaleString("en-PK")}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-slate-400 whitespace-nowrap">
                                        {formatDate(invoice.createdAt)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate(`/invoices/${invoice._id}`)
                                            }
                                            title="View Invoice"
                                            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
                                        >
                                            <Eye size={17} />
                                            View
                                        </button>
                                    </td>

                                </tr>
                            ))
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {!loading && pagination && pagination.totalPages > 0 && (
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-[#25313D]">

                    <p className="text-sm text-[#94A3B8]">
                        Showing page {pagination.page} of {pagination.totalPages}
                        {" "}({pagination.totalRecords} invoices)
                    </p>

                    <div className="flex items-center gap-3">

                        <button
                            disabled={!pagination.hasPrevPage}
                            onClick={() => setPage(prev => prev - 1)}
                            className="px-4 py-2 text-sm rounded-lg bg-[#25313D] text-slate-300 hover:bg-[#344454] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <button
                            disabled={!pagination.hasNextPage}
                            onClick={() => setPage(prev => prev + 1)}
                            className="px-4 py-2 text-sm rounded-lg bg-[#25313D] text-slate-300 hover:bg-[#344454] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ListInvoiceSection;
