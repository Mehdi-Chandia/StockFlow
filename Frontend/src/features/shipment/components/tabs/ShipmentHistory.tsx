import { useCallback, useEffect, useState } from "react"
import type { filters } from "../../types/shipment"
import ShipmentHistorySearchSection from "../ShipmentHistorySearchSection";
import axios from "axios";
import { getWarehousesForPO } from "../../../warehouse/services/warehouseService";
import ListShipment from "../ListShipment";

const ShipmentHistory = () => {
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
            // console.log("warehouses", response.data.warehouses);
            setWarehouses(response.data.warehouses)
            
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching warehouses", error.response?.data);
            }
        }
    }

     const handleFiltersChange = useCallback((filter: Partial<filters>) => {
        setFilters(prev => ({
            ...prev,
            ...filter
        }));

        setPage(1);
    }, []);
    useEffect(() => {
    fetchWarehouses()
    }, [])


  return (
    <div>
        {/* search section */}
        <section>
            <ShipmentHistorySearchSection
            filters={filters}
            onFilterChange={handleFiltersChange}
            warehouses={warehouses}
            />
        </section>
        {/* list */}
        <section className="mt-2">
            <ListShipment
            page={page}
            setPage={setPage}
            filters={filters}
            />
        </section>
    </div>
  )
}

export default ShipmentHistory