
import { useEffect, useState } from "react";
import { Eye, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { IStockMovement, StockMovFilters } from "../types/stockMovement";
import type { Pagination } from "../../../types/globalTypes";
import axios from "axios";
import { listStockMovs } from "../services/stockMovement";

interface props {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  filters: StockMovFilters;
}

interface StockMovementListItem extends IStockMovement {
  productDetails?: {
    _id: string;
    name: string;
    sku: string;
    category?: string;
    brand?: string;
  };
  warehouseDetails?: {
    _id: string;
    name: string;
    code?: string;
  };
  userDetails?: {
    _id: string;
    firstName: string;
    lastName: string;
    empID?: string;
  };
}

const ListStockMovs = ({ page, setPage, filters }: props) => {
  const navigate = useNavigate();

  const [stockMovements, setStockMovements] = useState<StockMovementListItem[]>([]);
  const [pagination, setPagination] = useState<Pagination>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockMovs = async () => {
      setLoading(true);

      try {
        const response = await listStockMovs(filters, page, 7);

        console.log("sm", response.data);
        
        setStockMovements(response.data.movements);
        setPagination(response.data.pagination);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("Error while fetching stock movements", error.response?.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStockMovs();
  }, [filters, page]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "IN":
        return "bg-emerald-500/10 text-emerald-400";
      case "OUT":
        return "bg-red-500/10 text-red-400";
      case "TRANSFER":
        return "bg-blue-500/10 text-blue-400";
      default:
        return "bg-slate-500/10 text-slate-400";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16 text-cyan-400">
        Loading stock movements...
      </div>
    );
  }

  return (
    <div className="bg-[#111B25] border border-[#25313D] rounded-xl overflow-hidden">

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[950px]">
          <thead className="bg-[#0B1118] text-slate-400 text-sm">
            <tr>
              <th className="px-5 py-4 font-medium">Product</th>
              <th className="px-5 py-4 font-medium">SKU</th>
              <th className="px-5 py-4 font-medium">Type</th>
              <th className="px-5 py-4 font-medium">Quantity</th>
              <th className="px-5 py-4 font-medium">Warehouse</th>
              <th className="px-5 py-4 font-medium">Performed By</th>
              <th className="px-5 py-4 font-medium">Date</th>
              <th className="px-5 py-4 font-medium text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#25313D]">
            {stockMovements.length > 0 ? (
              stockMovements.map((movement) => (
                <tr
                  key={movement._id?.toString()}
                  className="hover:bg-[#18232E] transition-colors"
                >
                  <td className="px-5 py-4">
                    <p className="text-white font-medium">
                      {movement.productDetails?.name || "Unknown Product"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-400 text-sm">
                    {movement.productDetails?.sku || "-"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getTypeStyle(
                        movement.type
                      )}`}
                    >
                      {movement.type === "IN" && <ArrowDownLeft size={13} />}
                      {movement.type === "OUT" && <ArrowUpRight size={13} />}
                      {movement.type}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-white font-medium">
                    {movement.movementQty}
                  </td>

                  <td className="px-5 py-4 text-slate-300 text-sm">
                    {movement.warehouseDetails?.name || "-"}
                  </td>

                  <td className="px-5 py-4 text-slate-300 text-sm">
                    {movement.userDetails
                      ? `${movement.userDetails.firstName} ${movement.userDetails.lastName}`
                      : "Unknown User"}
                  </td>

                  <td className="px-5 py-4 text-slate-400 text-sm">
                    {movement.createdAt
                      ? formatDate(movement.createdAt.toString())
                      : "-"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center">
                      <button
                        onClick={() =>
                          navigate(`/stock-movements/${movement._id}`)
                        }
                        title="View Stock Movement"
                        className="p-2 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                      >
                        <Eye size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-12 text-slate-500">
                  No stock movements found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-5 py-4 border-t border-[#25313D]">
          <p className="text-sm text-slate-400">
            Showing page {pagination.page} of {pagination.totalPages}
            {" "}({pagination.totalRecords} movements)
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage((prev) => prev - 1)}
              className="px-3 py-2 text-sm rounded-lg border border-[#25313D] text-slate-300 hover:bg-[#18232E] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <button
              disabled={!pagination.hasNextPage}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-3 py-2 text-sm rounded-lg border border-[#25313D] text-slate-300 hover:bg-[#18232E] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListStockMovs;
