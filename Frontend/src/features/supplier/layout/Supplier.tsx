import  { Truck } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import SupplierStatCards from "../components/SupplierStatCards";
import { useEffect, useState } from "react";
import { SupplierStatus, type ISupplier, type SupplierFilters, type SupplierStats } from "../types/supplier";
import SupplierSearchSection from "../components/SupplierSearchSection";
import axios from "axios";
import { getSupplierStats, updateSupplierStatus } from "../services/supplier";
import { toast } from "react-toastify";
import ConfirmationModal from "../../../components/common/ConfirmationModal";
import ListSuppliers from "../components/ListSuppliers";

const Supplier = () => {
  const [filters, setFilters]=useState<SupplierFilters>({
    search: "",
    status: "",
    category: ""
  })
  const[page, setPage]=useState(1);
  const [statusModal, setStatusModal]=useState<{supplier: ISupplier, status: SupplierStatus} | null>(null)
  const [updatedSupplier, setUpdatedSupplier]=useState<{supplierId: string, status: SupplierStatus} | null>(null)
  const [loading, setLoading]= useState(false)
  const [supplierStats, setSupplierStats]= useState<SupplierStats>({
    totalSupp: 0,
    activeSupp: 0,
    inactiveSupp: 0,
    totalCategories: 0
  })
  
  const handleFilters=(filter: SupplierFilters)=>{
    setFilters(filter)
    setPage(1)
  }

  // handle status click
const handleStatusClick= (supplier: ISupplier)=>{
  setStatusModal({
    supplier: supplier,
    status: supplier.status === SupplierStatus.ACTIVE ? SupplierStatus.INACTIVE : SupplierStatus.ACTIVE,
  })
}

// handle confirm status
const handleConfirmStatus= async ()=>{
  if (!statusModal?.supplier._id) {
    return;
  }

  setLoading(true)
  try {
    const response= await updateSupplierStatus(statusModal.supplier._id, statusModal.status);
    console.log("response ", response.data);
    toast.success("Status updated successfully");
    setUpdatedSupplier({
      supplierId: statusModal.supplier._id,
      status: statusModal.status
    })
    setStatusModal(null)

  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log("error while updating status", error.response?.data);
    }
  }finally{
    setLoading(false)
  }
}

  // get stats
  useEffect(() => {
    const getStats= async ()=>{
      try {
        const response = await getSupplierStats()
        setSupplierStats(response.data)

      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("error while fetching supplier stats", error.response?.data);
        }
      }
    }
    getStats()
  }, [])

  return (
    <div className="p-4 space-y-2">
{/* Status confirmation modal */}
<section>
  {statusModal && (
    <ConfirmationModal
      title="Update Supplier Status"
      message={`Are you sure you want to change this supplier's status to ${statusModal.status}?`}
      itemName={statusModal.supplier.companyName || statusModal.supplier.name}
      confirmText="Update Status"
      cancelText="Cancel"
      variant={statusModal.status === SupplierStatus.ACTIVE ? "success" : "warning"}
      onConfirm={handleConfirmStatus}
      onClose={() => setStatusModal(null)}
      loading={loading}
    />
  )}
</section>
      {/* page header */}
      <section>
        <PageHeader
          icon= {Truck}
         title= "Suppliers"
         description= "Manage your suppliers, contact details, and supplied product categories."
         buttonText= "Add Supplier"
          buttonPath= "/suppliers/create"
        />
      </section>
      {/* card stats */}
      <section>
        <SupplierStatCards
        stats={supplierStats}
        />
      </section>
      {/* search section */}
      <section>
        <SupplierSearchSection
        filters={filters}
        onFilterChange={handleFilters}
        />
      </section>
      {/* list */}
      <section>
        <ListSuppliers
        page={page}
        setPage={setPage}
        filters={filters}
        handleStatusClick={handleStatusClick}
        updatedSupplier={updatedSupplier!}
        />
      </section>
    </div>
  )
}

export default Supplier;