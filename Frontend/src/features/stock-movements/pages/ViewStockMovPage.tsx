
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Package, Warehouse, UserRound, CalendarDays, FileText,
} from "lucide-react";
import type { IStockMovement } from "../types/stockMovement";
import axios from "axios";
import { getStockMov } from "../services/stockMovement";

interface PopulatedProduct {
  _id: string;
  name: string;
  sku: string;
  category?: string;
  brand?: string;
  purchasePrice?: number;
  sellPrice?: number;
}

interface PopulatedWarehouse {
  _id: string;
  name: string;
  code?: string;
}

interface PopulatedUser {
  _id: string;
  firstName: string;
  lastName: string;
  empID?: string;
  email?: string;
}

type PopulatedStockMovement = Omit<
  IStockMovement,
  "productId" | "warehouseId" | "fromWareHouseId" | "toWareHouseId" | "performedBy"
> & {
  productId: PopulatedProduct;
  warehouseId?: PopulatedWarehouse;
  fromWareHouseId?: PopulatedWarehouse;
  toWareHouseId?: PopulatedWarehouse;
  performedBy: PopulatedUser;
};

const ViewStockMovPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [stockMovement, setStockMovement] = useState<PopulatedStockMovement>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockMov = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const response = await getStockMov(id);
        console.log("stock movement", response.data);
        setStockMovement(response.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("Error while fetching stock movement", error.response?.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStockMov();
  }, [id]);

  const formatDate = (date?: string | Date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "IN":
        return "bg-emerald-500/10 text-emerald-400";
      case "OUT":
        return "bg-red-500/10 text-red-400";
      case "TRANSFER":
        return "bg-blue-500/10 text-blue-400";
      default:
        return "bg-slate-500/10 text-slate-400";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-cyan-400">
        Loading stock movement...
      </div>
    );
  }

  if (!stockMovement) {
    return (
      <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-10 text-center">
        <p className="text-slate-400 mb-4">Stock movement not found.</p>
        <button
          onClick={() => navigate("/stock-movements")}
          className="text-cyan-400 hover:text-cyan-300"
        >
          Back to Stock Movements
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/stock-movements")}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 mb-3"
          >
            <ArrowLeft size={16} />
            Back to Stock Movements
          </button>

          <h1 className="text-2xl font-semibold text-white">
            Stock Movement Details
          </h1>

          <p className="text-sm text-slate-400 mt-1">
            Review the details of this stock transaction.
          </p>
        </div>

        <span
          className={`w-fit inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${getTypeStyle(
            stockMovement.type
          )}`}
        >
          {stockMovement.type === "IN" && <ArrowDownLeft size={16} />}
          {stockMovement.type === "OUT" && <ArrowUpRight size={16} />}
          {stockMovement.type}
        </span>
      </div>

      {/* Product Details */}
      <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <Package className="text-cyan-400" size={20} />
          <h2 className="text-white font-semibold">Product Information</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">Product Name</p>
            <p className="text-white font-medium">
              {stockMovement.productId?.name || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">SKU</p>
            <p className="text-white font-medium">
              {stockMovement.productId?.sku || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Category</p>
            <p className="text-white font-medium">
              {stockMovement.productId?.category || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Brand</p>
            <p className="text-white font-medium">
              {stockMovement.productId?.brand || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Movement Details */}
      <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <FileText className="text-cyan-400" size={20} />
          <h2 className="text-white font-semibold">Movement Information</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">Movement Type</p>
            <p className="text-white font-medium">{stockMovement.type}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Movement Quantity</p>
            <p className="text-white font-medium">{stockMovement.movementQty}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Reason</p>
            <p className="text-white font-medium">{stockMovement.reason}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Quantity Before</p>
            <p className="text-white font-medium">{stockMovement.quantityBefore}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Quantity After</p>
            <p className="text-white font-medium">{stockMovement.quantityAfter}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Movement Date</p>
            <p className="text-white font-medium">
              {formatDate(stockMovement.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Warehouse Details */}
      <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <Warehouse className="text-cyan-400" size={20} />
          <h2 className="text-white font-semibold">Warehouse Information</h2>
        </div>

        {stockMovement.fromWareHouseId || stockMovement.toWareHouseId ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="text-sm text-slate-500 mb-1">From Warehouse</p>
              <p className="text-white font-medium">
                {stockMovement.fromWareHouseId?.name || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">To Warehouse</p>
              <p className="text-white font-medium">
                {stockMovement.toWareHouseId?.name || "-"}
              </p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm text-slate-500 mb-1">Warehouse</p>
            <p className="text-white font-medium">
              {stockMovement.warehouseId?.name || "-"}
            </p>
          </div>
        )}
      </div>

      {/* Reference and User */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <UserRound className="text-cyan-400" size={20} />
            <h2 className="text-white font-semibold">Performed By</h2>
          </div>

          <p className="text-white font-medium">
            {stockMovement.performedBy
              ? `${stockMovement.performedBy.firstName} ${stockMovement.performedBy.lastName}`
              : "Unknown User"}
          </p>

          <p className="text-sm text-slate-400 mt-1">
            {stockMovement.performedBy?.empID || "-"}
          </p>

          <p className="text-sm text-slate-400 mt-1">
            {stockMovement.performedBy?.email || "-"}
          </p>
        </div>

        <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <CalendarDays className="text-cyan-400" size={20} />
            <h2 className="text-white font-semibold">Reference Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500 mb-1">Reference Type</p>
              <p className="text-white font-medium">
                {stockMovement.referenceType || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Reference ID</p>
              <p className="text-white font-medium break-all">
                {stockMovement.referenceId?.toString() || "-"}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewStockMovPage;
