import { ShoppingCart } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import StatCardSection from "../components/StatCardSection";
import { useEffect, useState } from "react";
import { OrderStatus, type IOrder, type OrderFilters, type OrderStats } from "../types/order";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import { getWarehousesForPO } from "../../warehouse/services/warehouseService";
import axios from "axios";
import OrderSearchSection from "../components/OrderSearchSection";
import { cancelOrder, deliveredOrder, getOrderStats } from "../service/order";
import { toast } from "react-toastify";
import ListOrders from "../components/ListOrders";
import ConfirmationModal from "../../../components/common/ConfirmationModal";

const Order = () => {
  const [filters, setFilters] = useState<OrderFilters>({
    search: "",
    warehouseId: "",
    status: "",
  });
  const [page, setPage] = useState(1);
  const [warehouses, setWarehouses] = useState<WarehouseI[]>([]);
  const [updatedOrder, setUpdatedOrder] = useState<{
    orderId: string;
    status: OrderStatus;
  } | null>(null);
  const [statusModal, setStatusModal] = useState<{
    order: IOrder;
    status: OrderStatus;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [orderStats, setOrderStats]= useState<OrderStats>({
    totalOrders: 0,
    pendingOrders: 0,
    cancelledOrders: 0,
    deliveredOrders: 0
  })

  // handle status click
  const handleStatusClick = (order: IOrder, status: OrderStatus) => {
    setStatusModal({
      order,
      status,
    });
  };
  // handle filters change
  const handleFiltersChange = (filter: OrderFilters) => {
    setFilters({
      search: filter.search,
      warehouseId: filter.warehouseId,
      status: filter.status,
    });
    setPage(1);
  };

  // fetch warehouses
  const fetchWarehouses = async () => {
    try {
      const response = await getWarehousesForPO();
      // console.log("warehouses", response.data.warehouses);
      setWarehouses(response.data.warehouses);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouses", error.response?.data);
      }
    }
  };

  // handle order status change
  const handleStatusChange = async () => {
    const { order, status } = statusModal;
    const orderId = order._id;

    setLoading(true);
    if (!status || !orderId) return;
    try {
      if (status === OrderStatus.DELIVERED) {
        await deliveredOrder(orderId);
        setUpdatedOrder({
          orderId,
          status: OrderStatus.DELIVERED,
        });
      } else if (status === OrderStatus.CANCELLED) {
        await cancelOrder(orderId);
        setUpdatedOrder({
          orderId,
          status: OrderStatus.CANCELLED,
        });
      } else {
        toast.error("invalid status type");
      }
      toast.success("Order status updated Successfully!");
      setStatusModal(null);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(
          "error while updating the status of order",
          error.response?.data,
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // get stats
  const getStats= async ()=>{
    try {
      const response= await getOrderStats()
      setOrderStats(response.data)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching order stats", error.response?.data);
      }
    }
  }

  useEffect(() => {
    fetchWarehouses();
    getStats()
  }, []);

  return (
    <div className="p-2">
      {/* status modal */}
      {statusModal && (
        <ConfirmationModal
          title={
            statusModal.status === OrderStatus.DELIVERED
              ? "Deliver Order"
              : "Cancel Order"
          }
          message={
            statusModal.status === OrderStatus.DELIVERED
              ? "Are you sure you want to mark this order as delivered?"
              : "Are you sure you want to cancel this order?"
          }
          itemName={statusModal.order.orderId}
          confirmText={
            statusModal.status === OrderStatus.DELIVERED
              ? "Yes, Deliver"
              : "Yes, Cancel"
          }
          variant={
            statusModal.status === OrderStatus.DELIVERED ? "success" : "danger"
          }
          loading={loading}
          onConfirm={handleStatusChange}
          onClose={() => setStatusModal(null)}
        />
      )}

      {/* header */}
      <PageHeader
        icon={ShoppingCart}
        title="Customer Orders"
        description="Manage customer orders, track fulfillment, and monitor outgoing inventory."
        buttonText="Create Order"
        buttonPath="/orders/create"
      />
      {/* stat cards */}
      <StatCardSection 
      stats={orderStats}
      />
      {/* search section */}
      <section className="mt-2">
        <OrderSearchSection
          filters={filters}
          warehouses={warehouses}
          onFiltersChange={handleFiltersChange}
        />
      </section>
      {/* list orders */}
      <section className="mt-2">
        <ListOrders
          page={page}
          setPage={setPage}
          filters={filters}
          updatedOrder={updatedOrder}
          onStatusClick={handleStatusClick}
        />
      </section>
    </div>
  );
};

export default Order;
