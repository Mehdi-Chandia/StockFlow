import {
  FileText,
  Banknote,
  Tags,
  Calculator,
} from "lucide-react";
import type { IStatCard } from "../../../components/common/StatCard";
import StatsCards from "../../../components/common/StatCard";
import type { InvoiceStats } from "../types/invoice";

interface props{
  stats: InvoiceStats
}


const InvoiceStatCardSection = ({stats}: props) => {

  const invoiceStats: IStatCard[] = [
  {
    title: "Total Invoices",
    value: stats.totalInvoices,
    icon: FileText,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    supportingText: "All generated invoices",
  },
  {
    title: "Total Billed",
    value: `Rs. ${stats.totalBilled}M`,
    icon: Banknote,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    supportingText: "Total invoiced amount",
  },
  {
    title: "Total Discounts",
    value: `Rs. ${stats.totalDiscounts}`,
    icon: Tags,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/10",
    supportingText: "Discounts applied to invoices",
  },
  {
    title: "Average Invoice",
    value: `Rs. ${stats.averageInvoice}`,
    icon: Calculator,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/10",
    supportingText: "Average invoice value",
  },
];

  return (
    <StatsCards stats={invoiceStats}/>
  )
}

export default InvoiceStatCardSection