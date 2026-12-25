import {
  PackageCheck,
  Boxes,
  PackageX,
  CalendarDays,
} from "lucide-react";
import StatsCards, { type IStatCard } from "../../../components/common/StatCard";
import type { ShipmentStats } from "../types/shipment";

interface props {
  stats: ShipmentStats;
}

const ShipmentStatCard = ({ stats }: props) => {

  const shipmentStats: IStatCard[] = [
    {
      title: "Total Shipments",
      value: stats.totalShipments,
      icon: PackageCheck,
      iconColor: "text-cyan-400",
      iconBg: "bg-cyan-400/10",
      supportingText: "All received shipments",
    },
    {
      title: "Total Items Received",
      value: stats.totalReceivedItems,
      icon: Boxes,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-400/10",
      supportingText: "Total units received",
    },
    {
      title: "Damaged Items",
      value: stats.totalDamagedItems,
      icon: PackageX,
      iconColor: "text-amber-400",
      iconBg: "bg-amber-400/10",
      supportingText: "Total damaged units",
    },
    {
      title: "This Month",
      value: stats.thisMonthShipments,
      icon: CalendarDays,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-400/10",
      supportingText: "Shipments received this month",
    },
  ];

  return <StatsCards stats={shipmentStats} />;
};

export default ShipmentStatCard;