
import { Package } from "lucide-react";
import type { IProduct } from "../../features/product/types/product";
import { Link } from "react-router-dom";

interface props {
  prods: IProduct[];
}

const TopProducts = ({ prods }: props) => {
  const recentProducts = [...prods]
    .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
    .slice(0, 5);

  return (
    <div className="bg-[#1B1F23] p-6 max-w-3xl border border-[#2A3036] ml-4 rounded-2xl h-full">
      <div className="flex justify-between items-center p-2">
        <h3 className="text-[#F3F4F6] text-xl font-semibold">
          Recent Products
        </h3>
        <Package className="text-[#818CF8]" size={40} />
        <Link to={"/products"} className="text-[#A1A1AA] hover:text-[#F3F4F6] px-4 py-2 rounded-xl">
          View products →
        </Link>
      </div>

      <div className="rounded-xl border border-[#2A3036] overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#22D3EE]">#</th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">Product</th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">Status</th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">SKU</th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">Category</th>
              <th className="px-6 py-4 text-left text-lg font-medium text-[#71717A]">Sell Price</th>
            </tr>
          </thead>

          <tbody>
            {recentProducts.length > 0 ? (
              recentProducts.map((item, index) => (
                <tr key={item._id} className="border-t border-[#2A3036] hover:bg-[#20252A] transition-colors">
                  <td className="px-6 py-4 text-sm text-[#22D3EE]">{index + 1}</td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">{item.name}</td>
                  <td className={`px-6 py-4 text-sm ${item.status === "ACTIVE" ? "text-emerald-400" : "text-red-400"}`}>
                    {item.status}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">{item.sku}</td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">{item.category}</td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {item.sellPrice.toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-6 text-[#71717A]">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopProducts;
