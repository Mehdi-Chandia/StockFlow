import { useEffect, useState } from "react";
import { getWarehousesForPO } from "../../../warehouse/services/warehouseService";
import type { filters } from "../../types/shipment";
import axios from "axios";
import PendingPOSearchSection from "../PendingPOSearchSection";
import PendingPOList from "../PendingPOList";

const PendingPO = () => {

      const [filters, setFilters]=useState<filters>({
        search:"",
        warehouseId:""
    })
    const[page, setPage]=useState(1);
    const [warehouses, setWarehouses]=useState([])

    // fetch warehouses to pass the search section
    const fetchWarehouses= async ()=>{
        try {
            const response= await getWarehousesForPO();
            console.log("warehouses", response.data.warehouses);
            setWarehouses(response.data.warehouses)
            
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching warehouses", error.response?.data);
            }
        }
    }

    // handle filter change 
const handleFiltersChange = (filter: Partial<filters>) => {
    setFilters(prev => ({
        ...prev,
        ...filter
    }));

    setPage(1);
};
    
    useEffect(() => {
    fetchWarehouses()
    }, [])

  return (
    <div>
      {/* PO search section */}
      <section>
        <PendingPOSearchSection
        filters={filters}
        onFilterChange={handleFiltersChange}
        warehouses={warehouses}
        />
      </section>
      {/* POs waiting to be received */}
      <section className="mt-2">
        <PendingPOList
        page={page}
        setPage={setPage}
        filters={filters}
        />
      </section>
    </div>
  )
}

export default PendingPO