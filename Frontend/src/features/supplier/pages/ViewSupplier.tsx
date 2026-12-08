
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Building2, Mail, Phone, MapPin, User, Loader2,
} from "lucide-react";
import axios from "axios";
import type { ISupplier } from "../types/supplier";
import { SupplierStatus } from "../types/supplier";
import { getSupplier } from "../services/supplier";

const ViewSupplier = () => {
  const { supplierId } = useParams();
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState<ISupplier | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchSupplier = async () => {
    if (!supplierId) return;

    setLoading(true);

    try {
      const response = await getSupplier(supplierId);

      // ApiResponse wraps the supplier inside its "data" property.
      setSupplier(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(
          "Error while fetching supplier:",
          error.response?.data
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupplier();
  }, [supplierId]);

  const Detail = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: React.ElementType;
    label: string;
    value?: string;
  }) => (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-[#0B1118] p-2 text-cyan-400">
        <Icon size={18} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-slate-200">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-slate-400">
        <Loader2 size={22} className="animate-spin text-cyan-400" />
        Loading supplier...
      </div>
    );
  }

  if (!supplier) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <div className="rounded-xl border border-[#25313D] bg-[#111B25] py-12 text-center">
          <p className="text-slate-300">Supplier not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Supplier Details
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            View supplier contact and company information.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1.5 text-xs font-medium ${
            supplier.status === SupplierStatus.ACTIVE
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {supplier.status}
        </span>
      </div>

      {/* Supplier information */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Basic details */}
        <section className="rounded-xl border border-[#25313D] bg-[#111B25] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-[#25313D] pb-4">
            <Building2 className="text-cyan-400" size={20} />
            <h2 className="font-semibold text-white">Company Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Detail
              icon={Building2}
              label="Company Name"
              value={supplier.companyName}
            />
            <Detail
              icon={User}
              label="Contact Person"
              value={supplier.name}
            />
          </div>
        </section>

        {/* Contact details */}
        <section className="rounded-xl border border-[#25313D] bg-[#111B25] p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-[#25313D] pb-4">
            <Phone className="text-cyan-400" size={20} />
            <h2 className="font-semibold text-white">Contact Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Detail
              icon={Mail}
              label="Email Address"
              value={supplier.email}
            />
            <Detail
              icon={Phone}
              label="Phone Number"
              value={supplier.phone}
            />
            <Detail
              icon={MapPin}
              label="City"
              value={supplier.city}
            />
            <Detail
              icon={MapPin}
              label="Address"
              value={supplier.address}
            />
          </div>
        </section>

        {/* Categories */}
        <section className="rounded-xl border border-[#25313D] bg-[#111B25] p-5 sm:p-6 lg:col-span-2">
          <h2 className="mb-4 font-semibold text-white">
            Supplied Categories
          </h2>

          <div className="flex flex-wrap gap-2">
            {supplier.categories?.length ? (
              supplier.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-300"
                >
                  {category.replaceAll("_", " ")}
                </span>
              ))
            ) : (
              <p className="text-sm text-slate-500">
                No categories added.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ViewSupplier;
