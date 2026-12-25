import { ChartNoAxesCombined } from "lucide-react";
import type { IInventory } from "../../features/inventory/types/inventory";
import type { InventoryStatus } from "../../features/inventory/types/inventory";
import { NavLink } from "react-router-dom";

interface props {
  inventories: IInventory[];
}

const InventoryOverview = ({ inventories }: props) => {
  const recentInventories = inventories.slice(0, 5);

  return (
    <div className="bg-[#1B1F23] p-6 max-w-3xl border border-[#2A3036] ml-4 rounded-2xl h-full">
      <div className="flex justify-between items-center p-2">
        <h3 className="text-[#F3F4F6] text-xl font-semibold">
          Inventory Overview
        </h3>
        <ChartNoAxesCombined className="text-[#818CF8]" size={40} />
        <NavLink to={"/inventory"} className="bg-[#20252A] border border-[#2A3036] text-[#A1A1AA] hover:text-[#F3F4F6] px-4 py-2 rounded-xl">
          View Inventory →
        </NavLink>
      </div>

      <div className="rounded-xl border border-[#2A3036] overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">
                Product ID
              </th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">
                Status
              </th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">
                Reorder Level
              </th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">
                Updated
              </th>
            </tr>
          </thead>

          <tbody>
            {recentInventories.length > 0 ? (
              recentInventories.map((item) => (
                <tr
                  key={item._id}
                  className="border-t border-[#2A3036] hover:bg-[#20252A] transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {item.productId.slice(-8)}
                  </td>
                  <td
                    className={`px-6 py-4 text-sm ${
                      item.quantity > 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {item.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {item.reorderlevel}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {item.updatedAt
                      ? new Date(item.updatedAt).toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-6 text-[#71717A]">
                  No inventory records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryOverview;
