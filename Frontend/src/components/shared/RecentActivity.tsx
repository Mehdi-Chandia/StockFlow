
import {
  ClipboardList,
  Truck,
  UserPlus,
  ArrowLeftRight,
  TriangleAlert,
  Package,
  FileText,
  Warehouse,
} from "lucide-react";
import type { IAuditLog } from "../../features/audit-logs/types/auditLog";
import { Link } from "react-router-dom";

interface props {
  activities: IAuditLog[];
}

const RecentActivity = ({ activities }: props) => {
  const getActivity = (activity: IAuditLog) => {
    if (activity.entityType === "SHIPMENT") {
      return { text: "Shipment Activity", icon: Truck, color: "text-[#818CF8]", bg: "bg-[#818CF8]/10" };
    }

    if (activity.entityType === "PURCHASE_ORDER") {
      return { text: "Purchase Order Activity", icon: ClipboardList, color: "text-[#22D3EE]", bg: "bg-[#22D3EE]/10" };
    }

    if (activity.entityType === "USER") {
      return { text: "User Activity", icon: UserPlus, color: "text-[#A78BFA]", bg: "bg-[#A78BFA]/10" };
    }

    if (activity.entityType === "STOCK_MOVEMENT") {
      return { text: "Stock Movement", icon: ArrowLeftRight, color: "text-[#34D399]", bg: "bg-[#34D399]/10" };
    }

    if (activity.entityType === "INVENTORY") {
      return { text: "Inventory Activity", icon: TriangleAlert, color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/10" };
    }

    if (activity.entityType === "PRODUCT") {
      return { text: "Product Activity", icon: Package, color: "text-[#22D3EE]", bg: "bg-[#22D3EE]/10" };
    }

    if (activity.entityType === "INVOICE") {
      return { text: "Invoice Activity", icon: FileText, color: "text-[#818CF8]", bg: "bg-[#818CF8]/10" };
    }

    return { text: `${activity.entityType.replace(/_/g, " ")} Activity`, icon: Warehouse, color: "text-[#71717A]", bg: "bg-[#71717A]/10" };
  };

  const recentActivities = [...activities]
    .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
    .slice(0, 5);

  const getTime = (date?: Date) => {
    if (!date) return "—";

    const diff = Math.max(0, Date.now() - new Date(date).getTime());
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="flex flex-col gap-3 bg-[#1B1F23] border border-[#2A3036] p-4 rounded-xl h-full">
      <div className="flex justify-between items-center">
        <h3 className="text-[#F3F4F6]">Recent Activities</h3>
        <Link to={"/audit-logs"} className="text-[#A1A1AA] text-xs hover:scale-105">View All →</Link>
      </div>

      {recentActivities.length > 0 ? (
        recentActivities.map((act) => {
          const activity = getActivity(act);
          const Icon = activity.icon;

          return (
            <div key={act._id} className="flex gap-3 items-center justify-between border border-[#2A3036] p-2 rounded-2xl hover:bg-[#20252A]">
              <span className={`${activity.bg} ${activity.color} p-2 rounded-full`}>
                <Icon size={18} />
              </span>

              <div className="flex-1 min-w-0">
                <p className="text-sm">{activity.text}</p>
                <span className="text-[#A1A1AA] text-xs">
                  {act.action} · {act.reason || "No description"}
                </span>
              </div>

              <p className="text-[#71717A] text-xs whitespace-nowrap">
                {getTime(act.createdAt)}
              </p>
            </div>
          );
        })
      ) : (
        <p className="text-center text-[#71717A] py-6">No recent activities</p>
      )}
    </div>
  );
};

export default RecentActivity;
