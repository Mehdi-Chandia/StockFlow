import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { IPurchaseOrder } from "../types/PurchaseOrder";
import axios from "axios";
import { getPO } from "../services/purchaseOrder";

const ViewPO = () => {
  const { poId } = useParams();

  const [purchaseOrder, setPurchaseOrder] = useState<IPurchaseOrder | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPO = async () => {
    if (!poId) return;

    setLoading(true);
    try {
      const response = await getPO(poId);
      setPurchaseOrder(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Error while fetching PO:", error.response?.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPO();
  }, [poId]);

  if (loading) return <p className="text-slate-400">Loading purchase order...</p>;
  if (!purchaseOrder) return <p className="text-slate-400">Purchase order not found.</p>;

  return (
    <div className="space-y-6 text-white">
      <div>
        <Link className="m-2 hover:text-blue-400 scale-100 transition-all duration-200" to={"/purchase-order"}>  ← Back</Link>
        <h1 className="text-2xl font-semibold">{purchaseOrder.poId}</h1>
        <p className="text-sm text-slate-400">Purchase Order Details</p>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-lg border border-[#2A3036] bg-[#111B25] p-5 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">Status</p>
          <p className="mt-1">{purchaseOrder.status}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Expected Date</p>
          <p className="mt-1">
            {new Date(purchaseOrder.expectedAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Warehouse</p>
          <p className="mt-1">{String(purchaseOrder.warehouseId)}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Supplier</p>
          <p className="mt-1">{String(purchaseOrder.supplierId)}</p>
        </div>
      </div>

      <div className="rounded-lg border border-[#2A3036] bg-[#111B25] p-5">
        <h2 className="mb-4 text-lg font-medium">Ordered Products</h2>

        <div className="space-y-3">
          {purchaseOrder.items.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-[#2A3036] pb-3 last:border-0"
            >
              <p className="text-slate-300">
                Product: {String(item.productId)}
              </p>
              <p className="text-slate-400">Qty: {item.quantity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewPO;