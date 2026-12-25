import { Users, UserCheck, UserX, Tags,
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatsCards from "../../../components/common/StatCard";
import type { SupplierStats } from "../types/supplier";

interface props{
  stats: SupplierStats
}


const SupplierStatCards = ({stats}: props) => {

  const supplierStats: IStatCard[] = [
  {
    title: "Total Suppliers",
    value: stats.totalSupp,
    icon: Users,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    supportingText: "All registered suppliers",
  },
  {
    title: "Active Suppliers",
    value: stats.activeSupp,
    icon: UserCheck,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    supportingText: "Currently active suppliers",
  },
  {
    title: "Inactive Suppliers",
    value: stats.inactiveSupp,
    icon: UserX,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10",
    supportingText: "Currently inactive suppliers",
  },
  {
    title: "Product Categories",
    value: stats.totalCategories,
    icon: Tags,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/10",
    supportingText: "Categories supplied",
  },
];

  return (
    <div>
        <StatsCards stats={supplierStats}/>
    </div>
  )
}

export default SupplierStatCards