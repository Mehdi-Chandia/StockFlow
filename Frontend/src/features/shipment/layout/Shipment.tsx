import { Truck } from "lucide-react"
import PageHeader from "../../../components/common/PageHeader"
import SupplierStatCard from "../components/ShipmentStatCard"
import ShipmentTabs from "../components/ShipmentTabs"
import { useEffect, useState } from "react"
import type { ShipmentStats } from "../types/shipment"
import axios from "axios"
import { getShipmentStats } from "../service/shipment"

const Shipment = () => {

  const [shipmentStats, setShipmentStats]= useState<ShipmentStats>({
    totalShipments: 0,
        totalReceivedItems: 0,
        totalDamagedItems: 0,
        thisMonthShipments: 0
  })

  // fetch stats
  useEffect(() => {
  const getStats= async ()=>{
    try {
      const response= await getShipmentStats()
      setShipmentStats(response.data)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching shipment stats", error.response?.data);
      }
    }
  }
  getStats()
  }, [])

  return (
    <div className="p-3">
        {/* page header */}
        <section>
            <PageHeader
            icon={Truck}
            title="Shipments"
            description="Track received shipments and manage pending purchase order receipts."
            />
        </section>
        {/* stat cards */}
        <section>
         <SupplierStatCard
         stats={shipmentStats}
         />
        </section>
        {/* Active tabs */}
        <section>
            <ShipmentTabs/>
        </section>
    </div>
  )
}

export default Shipment