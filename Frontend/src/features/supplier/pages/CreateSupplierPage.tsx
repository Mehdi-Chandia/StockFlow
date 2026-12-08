
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";
import {
  SupplierCategory,
} from "../types/supplier";
import {createSupplierSchema,type CreateSupplierData,} from "../schemas/supplier";

import { createSupplier } from "../services/supplier";

const CreateSupplierPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateSupplierData>({
    resolver: zodResolver(createSupplierSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      companyName: "",
      categories: [],
    },
  });

  const onSubmit = async (data: CreateSupplierData) => {
    try {
      await createSupplier(data);

      toast.success("Supplier created successfully");
      navigate("/suppliers");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(
          "Error while creating supplier:",
          error.response?.data
        );

        toast.error(
          error.response?.data?.message || "Failed to create supplier"
        );
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const categories = Object.values(SupplierCategory);

  const inputClass =
    "w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-500";

  const labelClass = "mb-2 block text-sm font-medium text-slate-300";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Back link */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Create Supplier
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Add a new supplier to your warehouse system.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-[#25313D] bg-[#111B25] p-5 sm:p-7"
      >
        {/* Company details */}
        <section>
          <h2 className="mb-5 border-b border-[#25313D] pb-3 font-semibold text-white">
            Company Details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Company Name</label>
              <input
                {...register("companyName")}
                placeholder="Enter company name"
                className={inputClass}
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.companyName.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Contact Person</label>
              <input
                {...register("name")}
                placeholder="Enter contact person's name"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Contact details */}
        <section>
          <h2 className="mb-5 border-b border-[#25313D] pb-3 font-semibold text-white">
            Contact Details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                {...register("email")}
                placeholder="supplier@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Phone</label>
              <input
                {...register("phone")}
                placeholder="Enter phone number"
                className={inputClass}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>City</label>
              <input
                {...register("city")}
                placeholder="Enter city"
                className={inputClass}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <input
                {...register("address")}
                placeholder="Enter complete address"
                className={inputClass}
              />
              {errors.address && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.address.message}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section>
          <h2 className="mb-2 font-semibold text-white">
            Supplier Categories
          </h2>

          <p className="mb-4 text-xs text-slate-500">
            Select all product categories this supplier provides.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-3 text-sm text-slate-300 transition hover:border-cyan-500/50"
              >
                <input
                  type="checkbox"
                  value={category}
                  {...register("categories")}
                  className="h-4 w-4 accent-cyan-500"
                />

                {category.replaceAll("_", " ")}
              </label>
            ))}
          </div>

          {errors.categories && (
            <p className="mt-2 text-xs text-red-400">
              {errors.categories.message}
            </p>
          )}
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#25313D] pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-lg border border-[#334155] px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-[#25313D]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting && (
              <Loader2 size={16} className="animate-spin" />
            )}
            {isSubmitting ? "Creating..." : "Create Supplier"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateSupplierPage;
