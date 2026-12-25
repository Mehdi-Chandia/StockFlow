import {Warehouse, WarehouseIcon, MapPin, Building2 } from "lucide-react";
import StatsCards, { type IStatCard } from "../../../components/common/StatCard";
import type { WareHouseStats } from "../types/warehouse";

interface props{
  stats: WareHouseStats
}

const WarehouseCards = ({stats}: props) => {
  const warehouseStats: IStatCard[] = [
    {
      title: "Total Warehouses",
      value: stats.totalWH,
      icon: Warehouse,
      iconColor: "text-[#06B6D4]",
      iconBg: "bg-[#06B6D4]/10",
      supportingText: "Registered locations",
    },
    {
      title: "Active Warehouses",
      value: stats.activeWH,
      icon: WarehouseIcon,
      iconColor: "text-[#10B981]",
      iconBg: "bg-[#10B981]/10",
      supportingText: "Currently operational",
    },
    {
      title: "Inactive Warehouses",
      value: stats.inactiveWH,
      icon: Building2,
      iconColor: "text-[#F59E0B]",
      iconBg: "bg-[#F59E0B]/10",
      supportingText: "Currently unavailable",
    },
    {
      title: "Cities Covered",
      value: stats.totalCities,
      icon: MapPin,
      iconColor: "text-[#8B5CF6]",
      iconBg: "bg-[#8B5CF6]/10",
      supportingText: "Across all locations",
    },
  ];

  return <StatsCards stats={warehouseStats} />;
};

export default WarehouseCards;
