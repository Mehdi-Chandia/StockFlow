import { FileText } from "lucide-react"
import PageHeader from "../../../components/common/PageHeader"
import InvoiceStatCardSection from "../components/InvoiceStatCardSection"
import { useEffect, useState } from "react"
import type { InvoiceFilters, InvoiceStats } from "../types/invoice"
import type { WarehouseI } from "../../warehouse/types/warehouse"
import { getWarehousesForPO } from "../../warehouse/services/warehouseService"
import axios from "axios"
import type { IUser } from "../../user/types/user"
import { getManagers } from "../../user/services/createUserService"
import InvoiceSearchSection from "../components/InvoiceSearchSection"
import ListInvoiceSection from "../components/ListInvoiceSection"
import { getInvoiceStats } from "../service/invoice"

const Invoice = () => {

  const [filters, setFilters]= useState<InvoiceFilters>({
    search: "",
    warehouseId: "",
    issuedBy:"",
  })
  const [page, setPage]= useState(1);
  const [warehouses, setWarehouses]= useState<WarehouseI[]>([])
  const [salesManagers, setSalesManager]= useState<IUser[]>([])
  const [invoiceStats, setInvoiceStats]= useState<InvoiceStats>({
    totalInvoices: 0,
        totalBilled: 0,
        totalDiscounts: 0,
        averageInvoice: 0
  })

  // handle filter change
  const handleFilterChange= (filter: Partial<InvoiceFilters>)=>{
    setFilters(prev => ({
      ...prev,
      ...filter
    }))

    setPage(1);
  }

   // fetch warehouses
  const fetchWarehouses = async () => {
    try {
      const response = await getWarehousesForPO();
      console.log("warehouses", response.data.warehouses);
      setWarehouses(response.data.warehouses);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouses", error.response?.data);
      }
    }
  };

  // fetch managers
   const fetchManagers = async () => {
    try {
      const response = await getManagers();
      console.log("managers", response.data.managers);
      setWarehouses(response.data.managers);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching managers", error.response?.data);
      }
    }
  };

  // get stats
  const getStats= async ()=>{
    try {
      const response = await getInvoiceStats()
      setInvoiceStats(response.data)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching stats", error.response?.data);
      }
    }
  }

  useEffect(() => {
  fetchManagers()
  fetchWarehouses()
  getStats()
  }, []);

  return (
    <div className="p-4">
        {/* page header */}
        <PageHeader
         icon={FileText}
         title="Invoices"
         description="Manage customer invoices, view billing details, and track generated invoices."
         />
         {/* stat cards */}
         <section>
            <InvoiceStatCardSection
            stats={invoiceStats}
            />
         </section>
         {/* search section */}
         <section>
          <InvoiceSearchSection
          filters={filters}
          warehouses={warehouses}
          managers={salesManagers}
          onFilterChange={handleFilterChange}
          />
         </section>
         {/* list invoices */}
         <section className="mt-3">
          <ListInvoiceSection
          page={page}
          setPage={setPage}
          filters={filters}
          />
         </section>
    </div>
  )
}

export default Invoice