
import {
  Package,
  PackageCheck,
  PackageX,
  CircleDollarSign,
} from "lucide-react";

import StatsCards, {
  type IStatCard,
} from "../../../components/common/StatCard";
import type { ProductStats } from "../types/product";

interface props{
  stats: ProductStats
}

const ProductCards = ({stats}: props) => {
  console.log("stats", stats);

  const productStats: IStatCard[] = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      change: 5.2,
      comparison: "vs last month",
      iconColor: "text-[#06B6D4]",
      iconBg: "bg-[#06B6D4]/10",
      icon: Package,
    },
    {
      title: "Active Products",
      value: stats.activeProds,
      change: 8.4,
      comparison: "vs last month",
      iconColor: "text-[#10B981]",
      iconBg: "bg-[#10B981]/10",
      icon: PackageCheck,
    },
    {
      title: "Inactive Products",
      value: stats.inactiveProds,
      change: -2.1,
      comparison: "vs last month",
      iconColor: "text-[#F59E0B]",
      iconBg: "bg-[#F59E0B]/10",
      icon: PackageX,
      inverseTrend: true,
    },
    {
      title: "Total Stock Value",
      value: `$${stats.totalStockValue}`,
      change: 6.7,
      comparison: "vs last month",
      iconColor: "text-[#8B5CF6]",
      iconBg: "bg-[#8B5CF6]/10",
      icon: CircleDollarSign,
    },
  ];

  return <StatsCards stats={productStats} />;
};

export default ProductCards;
