
import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { filters, IShipment, IShipmentPagination
} from "../types/shipment";
import { listShipments } from "../service/shipment";

interface Props {
    page: number;
    filters: filters;
    setPage: React.Dispatch<React.SetStateAction<number>>;
}

const ListShipment = ({ page, setPage, filters }: Props) => {
    const navigate = useNavigate();

    const [shipments, setShipments] = useState<IShipment[]>([]);
    const [pagination, setPagination] = useState<IShipmentPagination | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchShipments = async () => {
            try {
                setLoading(true);

                const response = await listShipments(filters, page, 7);

                const result = response.data;

                setShipments(result.shipments);
                setPagination(result.pagination);

                console.log("Shipments:", result.shipments);

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "Error while fetching shipments:",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchShipments();
    }, [filters, page]);

    if (loading) {
        return (
            <div className="text-center text-[#94A3B8] py-10">
                Loading shipments...
            </div>
        );
    }

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-xl overflow-hidden">

            <div className="overflow-x-auto">
                <table className="w-full text-left">

                    <thead className="bg-[#0B1118] text-[#94A3B8] text-sm">
                        <tr>
                            <th className="p-4">Shipment Number</th>
                            <th className="p-4">PO Number</th>
                            <th className="p-4">Supplier</th>
                            <th className="p-4">Warehouse</th>
                            <th className="p-4">Received Date</th>
                            <th className="p-4 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#25313D]">

                        {shipments.length > 0 ? (
                            shipments.map((shipment) => (
                                <tr
                                    key={shipment._id}
                                    className="text-sm text-[#F1F5F9] hover:bg-[#1A2733] transition"
                                >
                                    <td className="p-4 font-medium">
                                        {shipment.shipmentNumber}
                                    </td>

                                    <td className="p-4">
                                        {shipment.PoDetails?.poId || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {shipment.SupplierDetails?.name || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {shipment.WareHouseDetails?.name || "N/A"}
                                    </td>

                                    <td className="p-4 text-[#94A3B8]">
                                        {new Date(shipment.receivedAt).toLocaleDateString()}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() =>
                                                    navigate(`/shipments/${shipment._id}`)
                                                }
                                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-cyan-400 bg-cyan-400/10 hover:bg-cyan-400/20 transition"
                                            >
                                                <Eye size={16} />
                                                View
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="text-center py-10 text-[#94A3B8]"
                                >
                                    No shipments found.
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.totalItems > 0 && (
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 border-t border-[#25313D]">

                    <p className="text-sm text-[#94A3B8]">
                        Total shipments: {pagination.totalItems}
                    </p>

                    <div className="flex items-center gap-3">
                        <button
                            disabled={!pagination.hasPrevPage}
                            onClick={() => setPage(prev => prev - 1)}
                            className="px-4 py-2 rounded-lg border border-[#25313D] text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed hover:border-cyan-400"
                        >
                            Previous
                        </button>

                        <span className="text-sm text-[#94A3B8]">
                            Page {pagination.page} of {pagination.totalPages}
                        </span>

                        <button
                            disabled={!pagination.hasNextPage}
                            onClick={() => setPage(prev => prev + 1)}
                            className="px-4 py-2 rounded-lg border border-[#25313D] text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed hover:border-cyan-400"
                        >
                            Next
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
};

export default ListShipment;
