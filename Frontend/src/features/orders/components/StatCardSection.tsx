import {
  ShoppingCart,
  Clock,
  Package,
  CheckCircle
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatsCards from "../../../components/common/StatCard";
import type { OrderStats } from "../types/order";

interface props{
  stats: OrderStats
}

const StatCardSection = ({stats}: props) => {
  const orderStats: IStatCard[] = [
  {
    title: "Total Orders",
    value: stats.totalOrders,
    icon: ShoppingCart,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-400/10",
    supportingText: "All customer orders"
  },
  {
    title: "Pending Orders",
    value: stats.pendingOrders,
    icon: Clock,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10",
    supportingText: "Awaiting confirmation"
  },
  {
    title: "Cancelled Orders",
    value: stats.cancelledOrders,
    icon: Package,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-400/10",
    supportingText: "Previously Cancelled"
  },
  {
    title: "Completed Orders",
    value: stats.deliveredOrders,
    icon: CheckCircle,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/10",
    supportingText: "Successfully delivered"
  }
];

return(
    <StatsCards stats={orderStats}/>
)
}

export default StatCardSection