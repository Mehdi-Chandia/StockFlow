import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/common/PageHeader";
import { Warehouse } from "lucide-react";
import WarehouseCards from "../components/WareHouseStatCard";
import WarehouseSearchSection from "../components/WarehouseSearchSection";
import type {
  WareHouseFilters,
  WarehouseI,
  WareHouseStats,
  WareHouseStatus,
} from "../types/warehouse";
import WarehouseListSection from "../components/WarehouseLIstSection";
import { getWareHouseStats, updateWarehouseStatus } from "../services/warehouseService";
import { toast } from "react-toastify";
import axios from "axios";
import WarehouseStatusModal from "../components/WarehouseStatusModal";

const WareHousePage = () => {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
  });

  const [page, setPage] = useState(1);
  const [statusModal, setStatusModal] = useState<{
    warehouse: WarehouseI;
    status: WareHouseStatus;
  } | null>(null);

  const [updatedWarehouse, setUpdatedWarehouse] = useState<{
    warehouseId: string;
    status: WareHouseStatus;
  } | null>(null);

  const [warehouseStats, setWarehouseStats]= useState<WareHouseStats>({
     totalWH: 0,
      activeWH: 0,
      inactiveWH: 0,
      totalCities: 0
  })

  const handleFilterChange = (filters: WareHouseFilters) => {
    setFilters(filters);
    setPage(1);
  };

  const handleStatusClick = (warehouse: WarehouseI) => {
    setStatusModal({
      warehouse,
      status: warehouse.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
    });
  };

  const handleConfirmStatus = async () => {
    if (!statusModal?.warehouse._id) {
      return;
    }

    try {
      const { warehouse, status } = statusModal;
      const response = await updateWarehouseStatus(status, warehouse._id!);

      setUpdatedWarehouse({
        warehouseId: warehouse._id!,
        status: status,
      });

      toast.success("warehouse status updated successfully!");
      console.log("response of warehouse status updation", response);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(
          "error while updating the warehouse status ",
          error.response?.data,
        );
        console.log(error);
        
        toast.error(error.response?.data);
      }
    }
  };

  // get warehouse stats
  useEffect(() => {
  const getStats= async()=>{
    try {
      const response = await getWareHouseStats()
      console.log("stats", response.data);
      setWarehouseStats(response.data)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouse stats", error.response?.data);
      }
    }
  }

  getStats()
  }, [])

  return (
    <div className="flex flex-col gap-4 m-4">
      {/* status modal */}
      {statusModal && (
        <WarehouseStatusModal
          warehouseName={statusModal.warehouse.name}
          status={statusModal.status}
          onConfirm={handleConfirmStatus}
          onCancel={() => setStatusModal(null)}
        />
      )}
      {/* page header */}
      <section>
        <PageHeader
          title="WareHouse"
          description="Manage your warehouse locations and operations"
          icon={Warehouse}
          buttonText="Add Warehouse"
          buttonPath="/warehouses/create"
        />
      </section>
      {/* stat cards */}
      <section>
        <WarehouseCards 
        stats={warehouseStats}
        />
      </section>
      {/* search bar section */}
      <section>
        <WarehouseSearchSection
          filters={filters}
          onFiltersChange={handleFilterChange}
        />
      </section>
      {/* warehouse list */}
      <section>
        <WarehouseListSection
          page={page}
          setPage={setPage}
          filters={filters}
          onStatusClick={handleStatusClick}
          updatedWarehouse={updatedWarehouse}
        />
      </section>
    </div>
  );
};

export default WareHousePage;
