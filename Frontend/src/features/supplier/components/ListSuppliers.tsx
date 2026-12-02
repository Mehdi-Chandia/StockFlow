
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  Power,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import axios from "axios";

import {
  SupplierStatus,
  type ISupplier,
  type SupplierFilters,
  type SupplierPagination,
} from "../types/supplier";

import { listSuppliers } from "../services/supplier";

interface Props {
  page: number;
  filters: SupplierFilters;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  handleStatusClick: (supplier: ISupplier) => void;
  updatedSupplier: {
    supplierId: string;
    status: SupplierStatus;
  } | null;
}

const ListSuppliers = ({
  page,
  setPage,
  filters,
  handleStatusClick,
  updatedSupplier,
}: Props) => {
  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState<ISupplier[]>([]);
  const [pagination, setPagination] =
    useState<SupplierPagination | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchSuppliers = async () => {
    setLoading(true);

    try {
      const response = await listSuppliers(filters, page, 7);

      setSuppliers(response.data.suppliers ?? []);
      setPagination(response.data.pagination ?? null);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(
          "Error while fetching suppliers:",
          error.response?.data
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, [filters, page]);

  // Update the supplier row immediately after status change
  useEffect(() => {
    if (!updatedSupplier) return;

    setSuppliers((current) =>
      current.map((supplier) =>
        supplier._id === updatedSupplier.supplierId
          ? { ...supplier, status: updatedSupplier.status }
          : supplier
      )
    );
  }, [updatedSupplier]);

  const handleView = (supplierId?: string) => {
    if (!supplierId) return;
    navigate(`/suppliers/${supplierId}`);
  };

  const formatCategory = (category: string) =>
    category.replaceAll("_", " ");

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-[#25313D] bg-[#111B25] py-16">
        <Loader2 className="animate-spin text-cyan-400" size={28} />
        <span className="ml-3 text-sm text-slate-400">
          Loading suppliers...
        </span>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#25313D] bg-[#111B25]">

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left">
          <thead className="border-b border-[#25313D] bg-[#0B1118]">
            <tr className="text-xs uppercase tracking-wider text-slate-400">
              <th className="px-5 py-4 font-medium">Supplier</th>
              <th className="px-5 py-4 font-medium">Contact</th>
              <th className="px-5 py-4 font-medium">City</th>
              <th className="px-5 py-4 font-medium">Categories</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 text-center font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#25313D]">
            {suppliers.length > 0 ? (
              suppliers.map((supplier) => (
                <tr
                  key={supplier._id}
                  className="text-sm transition hover:bg-[#17232F]"
                >
                  {/* Supplier */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-200">
                      {supplier.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {supplier.companyName}
                    </p>
                  </td>

                  {/* Contact */}
                  <td className="px-5 py-4">
                    <p className="text-slate-300">{supplier.email}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {supplier.phone}
                    </p>
                  </td>

                  {/* City */}
                  <td className="px-5 py-4 text-slate-300">
                    {supplier.city}
                  </td>

                  {/* Categories */}
                  <td className="px-5 py-4">
                    <div className="flex max-w-[220px] flex-wrap gap-1.5">
                      {supplier.categories?.length ? (
                        supplier.categories.slice(0, 2).map((category) => (
                          <span
                            key={category}
                            className="rounded-md border border-[#334155] bg-[#0B1118] px-2 py-1 text-xs text-slate-300"
                          >
                            {formatCategory(category)}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-500">N/A</span>
                      )}

                      {supplier.categories?.length > 2 && (
                        <span className="rounded-md bg-[#25313D] px-2 py-1 text-xs text-slate-400">
                          +{supplier.categories.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        supplier.status === SupplierStatus.ACTIVE
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {supplier.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleView(supplier._id)}
                        title="View supplier"
                        className="rounded-lg border border-[#334155] p-2 text-slate-400 transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-400"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStatusClick(supplier)}
                        title="Update supplier status"
                        className="rounded-lg border border-[#334155] p-2 text-slate-400 transition hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-400"
                      >
                        <Power size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No suppliers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[#25313D] px-5 py-4">
          <p className="text-xs text-slate-400">
            Page {pagination.page} of {pagination.totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="rounded-lg border border-[#334155] p-2 text-slate-300 transition hover:bg-[#25313D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="rounded-lg border border-[#334155] p-2 text-slate-300 transition hover:bg-[#25313D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListSuppliers;
