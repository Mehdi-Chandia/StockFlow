import { useEffect, useState } from "react";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import type { IProduct } from "../../product/types/product";
import { getWarehousesForPO } from "../../warehouse/services/warehouseService";
import { getProductsForPO } from "../../product/services/productService";
import { getSuppliers } from "../../supplier/services/supplier";
import { createPO } from "../services/purchaseOrder";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

interface SupplierOption {
  _id: string;
  name: string;
  categories: string[];
}

interface POItem {
  productId: string;
  quantity: number;
}

const CreatePO = () => {
  const [loading, setLoading] = useState(false);

  const [warehouses, setWarehouses] = useState<WarehouseI[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);

  const [formData, setFormData] = useState({
    warehouseId: "",
    supplierId: "",
    expectedAt: "",
  });

  const [items, setItems] = useState<POItem[]>([
    { productId: "", quantity: 1 },
  ]);

  // Fetch dropdown data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const [warehouseRes, productRes, supplierRes] = await Promise.all([
          getWarehousesForPO(),
          getProductsForPO(),
          getSuppliers(),
        ]);

        console.log("suppliers ", supplierRes.data.data.suppliers);

        setWarehouses(warehouseRes.data.warehouses);
        setProducts(productRes.data.products);
        setSuppliers(supplierRes.data.data.suppliers);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("Error fetching PO data:", error.response?.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Update basic fields
  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update product rows
  const handleItemChange = (
    index: number,
    field: keyof POItem,
    value: string,
  ) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: field === "quantity" ? Number(value) : value,
            }
          : item,
      ),
    );
  };

  const addItem = () => {
    setItems([...items, { productId: "", quantity: 1 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const navigate= useNavigate()
  // Create PO
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...formData,
      items,
    };

    try {
      setLoading(true);

      const response = await createPO(payload);
      toast.success("Purchase Order created Successfully!")
      // console.log("Purchase order created:", response.data);
      navigate("/purchase-order")
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Error creating PO:", error.response?.data);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-white">
     <Link className="m-2 hover:text-blue-400 scale-100 transition-all duration-200" to={"/purchase-order"}>  ← Back</Link>
      <div>
        <h1 className="text-2xl font-semibold">Create Purchase Order</h1>
        <p className="mt-1 text-sm text-slate-400">
          Create a new purchase order for your warehouse.
        </p>
      </div>

      {loading && <p className="text-sm text-cyan-400">Loading...</p>}

      {/* Basic details */}
      <div className="grid gap-4 rounded-lg border border-[#2A3036] bg-[#111B25] p-5 sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm text-slate-400">Warehouse</label>
          <select
            name="warehouseId"
            value={formData.warehouseId}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-[#2A3036] bg-[#0B1118] p-3"
          >
            <option value="">Select warehouse</option>
            {warehouses.map((warehouse) => (
              <option key={warehouse._id} value={warehouse._id}>
                {warehouse.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-400">Supplier</label>
          <select
            name="supplierId"
            value={formData.supplierId}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-[#2A3036] bg-[#0B1118] p-3"
          >
            <option value="">Select supplier</option>

            {suppliers.map((supplier) => (
              <option key={supplier._id} value={supplier._id}>
                {supplier.name} — {supplier.categories?.join(", ")}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-400">
            Expected Delivery Date
          </label>
          <input
            type="date"
            name="expectedAt"
            value={formData.expectedAt}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-[#2A3036] bg-[#0B1118] p-3"
          />
        </div>
      </div>

      {/* Products */}
      <div className="rounded-lg border border-[#2A3036] bg-[#111B25] p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-medium">Products</h2>

          <button
            type="button"
            onClick={addItem}
            className="text-sm text-cyan-400 hover:text-cyan-300"
          >
            + Add Product
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid items-end gap-3 sm:grid-cols-[1fr_150px_auto]"
            >
              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Product
                </label>
                <select
                  value={item.productId}
                  onChange={(e) =>
                    handleItemChange(index, "productId", e.target.value)
                  }
                  required
                  className="w-full rounded-md border border-[#2A3036] bg-[#0B1118] p-3"
                >
                  <option value="">Select product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                  required
                  className="w-full rounded-md border border-[#2A3036] bg-[#0B1118] p-3"
                />
              </div>

              <button
                type="button"
                disabled={items.length === 1}
                onClick={() => removeItem(index)}
                className="rounded-md border border-red-500/30 px-4 py-3 text-sm text-red-400 disabled:opacity-30"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-cyan-500 px-6 py-3 font-medium text-[#0B1118] hover:bg-cyan-400 disabled:opacity-50"
      >
        Create Purchase Order
      </button>
    </form>
  );
};

export default CreatePO;
