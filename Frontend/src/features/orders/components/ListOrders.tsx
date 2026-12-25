
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";
import { OrderStatus, type IOrder, type OrderFilters } from "../types/order";
import type { Pagination } from "../../../types/globalTypes";
import { getOrders } from "../service/order";

interface props {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  filters: OrderFilters;
  onStatusClick: (order: IOrder, status: OrderStatus) => void;
  updatedOrder: {
    orderId: string;
    status: OrderStatus;
  } | null;
}

const ListOrders = ({ page, setPage, filters, updatedOrder, onStatusClick
}: props) => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch orders
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await getOrders(filters, page, 10);
      console.log("orders", response.data);
      
      setOrders(response.data.orders);
      setPagination(response.data.pagination);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Error fetching orders", error.response?.data);
        toast.error("Unable to fetch orders");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filters, page]);

  // Update order status in the list after successful API request
  useEffect(() => {
    if (!updatedOrder) return;

    setOrders((current) =>
      current.map((order) =>
        order._id === updatedOrder.orderId
          ? { ...order, status: updatedOrder.status }
          : order
      )
    );
  }, [updatedOrder]);

  return (
    <div className="bg-[#111B25] border border-[#25313D] rounded-xl overflow-hidden">

      {/* Header */}
      <div className="p-5 border-b border-[#25313D]">
        <h2 className="text-white text-lg font-semibold">Orders List</h2>
        <p className="text-sm text-[#94A3B8] mt-1">
          View and manage customer orders.
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#0B1118] text-[#94A3B8]">
            <tr>
              <th className="px-5 py-4">Order ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Sales Manager</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#25313D] text-[#F1F5F9]">
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-[#94A3B8]">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-[#94A3B8]">
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-[#172330]">

                  <td className="px-5 py-4 font-medium">
                    {order.orderId}
                  </td>

                  <td className="px-5 py-4">
                    {order.customerName}
                  </td>

                  <td className="px-5 py-4">
                    {order.managerDetails?.name || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === OrderStatus.PENDING
                          ? "bg-amber-500/10 text-amber-400"
                          : order.status === OrderStatus.DELIVERED
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-[#94A3B8]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">
                    {order.status === OrderStatus.PENDING ? (
                      <div className="flex justify-center items-center gap-2">

                        <button
                          onClick={() =>
                            onStatusClick(order, OrderStatus.DELIVERED)
                          }
                          title="Mark as delivered"
                          className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          onClick={() =>
                            onStatusClick(order, OrderStatus.CANCELLED)
                          }
                          title="Cancel order"
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        >
                          <X size={17} />
                        </button>

                      </div>
                    ) : (
                      <div className="text-center text-[#64748B]">—</div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-between items-center p-4 border-t border-[#25313D]">
          <p className="text-sm text-[#94A3B8]">
            Page {page} of {pagination.totalPages}
          </p>

          <div className="flex gap-2">
            <button
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage((prev) => prev - 1)}
              className="px-3 py-2 rounded-lg border border-[#25313D] text-white disabled:opacity-40"
            >
              Previous
            </button>

            <button
              disabled={!pagination.hasNextPage}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-3 py-2 rounded-lg border border-[#25313D] text-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListOrders;
