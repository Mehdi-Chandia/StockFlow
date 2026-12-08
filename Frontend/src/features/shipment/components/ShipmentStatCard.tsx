import {
    PackageCheck,
    Clock,
    CalendarCheck
} from "lucide-react";
import StatsCards, { type IStatCard } from "../../../components/common/StatCard";

const shipmentStats: IStatCard[] = [
    {
        title: "Total Shipments",
        value: 128,
        icon: PackageCheck,
        iconColor: "text-cyan-400",
        iconBg: "bg-cyan-400/10",
        supportingText: "All received shipments"
    },
    {
        title: "Pending Receipts",
        value: 8,
        icon: Clock,
        iconColor: "text-amber-400",
        iconBg: "bg-amber-400/10",
        supportingText: "Approved purchase orders"
    },
    {
        title: "Received Today",
        value: 5,
        icon: CalendarCheck,
        iconColor: "text-emerald-400",
        iconBg: "bg-emerald-400/10",
        supportingText: "Shipments received today"
    }
];

const SupplierStatCard = () => {
  return (
     <StatsCards stats={shipmentStats}/>
  )
}

export default SupplierStatCard