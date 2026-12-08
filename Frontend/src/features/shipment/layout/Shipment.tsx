import { Truck } from "lucide-react"
import PageHeader from "../../../components/common/PageHeader"
import SupplierStatCard from "../components/ShipmentStatCard"
import ShipmentTabs from "../components/ShipmentTabs"

const Shipment = () => {
  return (
    <div>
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
         <SupplierStatCard/>
        </section>
        {/* Active tabs */}
        <section>
            <ShipmentTabs/>
        </section>
    </div>
  )
}

export default Shipment