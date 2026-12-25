
import {
    Users,
    UserCheck,
    UserX,
    UserPlus
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatsCards from "../../../components/common/StatCard";
import type { UserStats } from "../types/user";


interface props{
    stats: UserStats
}

const UserStatCardSection = ({stats}: props) => {

    
const userStats: IStatCard[] = [
    {
        title: "Total Users",
        value: stats.totalUsers,
        icon: Users,
        iconColor: "text-cyan-400",
        iconBg: "bg-cyan-500/10",
        supportingText: "Registered system users"
    },
    {
        title: "Active Users",
        value: stats.activeUsers,
        icon: UserCheck,
        iconColor: "text-emerald-400",
        iconBg: "bg-emerald-500/10",
        supportingText: "Currently active accounts"
    },
    {
        title: "Inactive Users",
        value: stats.inactiveUsers,
        icon: UserX,
        iconColor: "text-red-400",
        iconBg: "bg-red-500/10",
        supportingText: "Deactivated accounts"
    },
    {
        title: "New Users",
        value: stats.newUsersLastMonth,
        icon: UserPlus,
        iconColor: "text-purple-400",
        iconBg: "bg-purple-500/10",
        supportingText: "Added this month"
    }
];

  return (
    <StatsCards stats={userStats}/>
  )
}

export default UserStatCardSection