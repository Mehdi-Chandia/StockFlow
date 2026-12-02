import {
  Users,
  UserCheck,
  UserX,
  Tags,
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatCard from "../../../components/shared/StatCard";
import StatsCards from "../../../components/common/StatCard";

const supplierStats: IStatCard[] = [
  {
    title: "Total Suppliers",
    value: 120,
    icon: Users,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    supportingText: "All registered suppliers",
  },
  {
    title: "Active Suppliers",
    value: 95,
    icon: UserCheck,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    supportingText: "Currently active suppliers",
  },
  {
    title: "Inactive Suppliers",
    value: 25,
    icon: UserX,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10",
    supportingText: "Currently inactive suppliers",
  },
  {
    title: "Product Categories",
    value: 12,
    icon: Tags,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/10",
    supportingText: "Categories supplied",
  },
];


const SupplierStatCards = () => {
  return (
    <div>
        <StatsCards stats={supplierStats}/>
    </div>
  )
}

export default SupplierStatCards