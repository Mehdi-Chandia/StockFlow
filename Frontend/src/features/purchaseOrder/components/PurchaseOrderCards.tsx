
import {
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatsCards from "../../../components/common/StatCard";



const poStats: IStatCard[] = [
  {
    title: "Total Purchase Orders",
    value: 128,
    icon: ShoppingCart,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-400/10",
    change: 12.5,
    comparison: "vs last month",
  },
  {
    title: "Pending Orders",
    value: 24,
    icon: Clock,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10",
    change: -5.2,
    comparison: "vs last month",
    inverseTrend: true,
  },
  {
    title: "Received Orders",
    value: 89,
    icon: CheckCircle,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/10",
    change: 8.4,
    comparison: "vs last month",
  },
  {
    title: "Cancelled Orders",
    value: 15,
    icon: XCircle,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-400/10",
    change: -3.6,
    comparison: "vs last month",
    inverseTrend: true,
  },
];

const PurchaseOrderCards = () => {
  return <StatsCards stats={poStats} />;
};

export default PurchaseOrderCards;
