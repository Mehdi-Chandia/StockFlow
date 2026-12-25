import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, FileText, CheckCircle } from "lucide-react";
import axios from "axios";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import type { IProduct } from "../../product/types/product";
import { getWarehousesForPO } from "../../warehouse/services/warehouseService";
import { getProductsForPO } from "../../product/services/productService";
import { OrderStatus } from "../types/order";
import { createOrderValidation, type CreateOrderData } from "../schemas/order";
import { createOrder } from "../service/order";


interface InvoiceDetails {
    _id: string;
    invoiceId: string;
}

const CreateOrderPage = () => {
    const navigate = useNavigate();

    const [warehouses, setWarehouses] = useState<WarehouseI[]>([]);
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [invoiceDetails, setInvoiceDetails] = useState<InvoiceDetails | null>(null);

    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm<CreateOrderData>({
        resolver: zodResolver(createOrderValidation),
        defaultValues: {
            customerName: "",
            customerPhone: "",
            warehouseId: "",
            discount: 0,
            status: OrderStatus.PENDING,
            items: [
                {
                    productId: "",
                    quantity: 1
                }
            ]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });

    // Fetch warehouses
    const fetchWarehouses = async () => {
        try {
            const response = await getWarehousesForPO();
            setWarehouses(response.data.warehouses);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Error fetching warehouses", error.response?.data);
            }
        }
    };

    // Fetch products
    const fetchProducts = async () => {
        try {
            const response = await getProductsForPO();
            setProducts(response.data.products);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Error fetching products", error.response?.data);
            }
        }
    };

    useEffect(() => {
        fetchWarehouses();
        fetchProducts();
    }, []);

    // Calculate order subtotal
    const selectedItems = watch("items");
    const discount = watch("discount") || 0;

    const subtotal = selectedItems.reduce((total, item) => {
        const product = products.find(
            (prod) => prod._id === item.productId
        );

        return total + (product?.sellPrice || 0) * (Number(item.quantity) || 0);
    }, 0);

    const discountAmount = subtotal * (Number(discount) / 100);
    const total = subtotal - discountAmount;

    // Submit order
    const onSubmit = async (data: CreateOrderData) => {
        try {
            setLoading(true);
            setErrorMessage("");

            const response = await createOrder(data);

            const invoice = response.data.data.invoice;

            setInvoiceDetails({
                _id: invoice._id,
                invoiceId: invoice.invoiceId
            });

        } catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMessage(
                    error.response?.data?.message || "Failed to create order"
                );
            } else {
                setErrorMessage("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    // Success screen
    if (invoiceDetails) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="w-full max-w-md rounded-xl border border-[#25313D] bg-[#111B25] p-8 text-center">

                    <CheckCircle size={48} className="mx-auto mb-4 text-emerald-400" />

                    <h2 className="text-xl font-semibold text-white">
                        Order Created Successfully!
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        Your order and invoice have been created successfully.
                    </p>

                    <div className="my-6 rounded-lg border border-[#25313D] bg-[#0B1118] p-4 text-left">
                        <p className="text-xs text-slate-400">Invoice Number</p>
                        <p className="mt-1 font-semibold text-white">
                            {invoiceDetails.invoiceId}
                        </p>
                    </div>

                    <button
                        onClick={() => navigate(`/invoices/${invoiceDetails._id}`)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
                    >
                        <FileText size={18} />
                        View Invoice
                    </button>

                    <button
                        onClick={() => navigate("/orders")}
                        className="mt-3 w-full rounded-lg border border-[#2A3036] px-4 py-2.5 text-sm text-slate-300 transition hover:bg-[#25313D]"
                    >
                        Back to Orders
                    </button>

                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-semibold text-white">
                    Create Order
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                    Create a new customer order and generate its invoice.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                {/* Customer Details */}
                <div className="rounded-xl border border-[#25313D] bg-[#111B25] p-5">
                    <h2 className="mb-5 font-semibold text-white">
                        Customer Details
                    </h2>

                    <div className="grid gap-4 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Customer Name
                            </label>
                            <input
                                {...register("customerName")}
                                placeholder="Enter customer name"
                                className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                            />
                            {errors.customerName && (
                                <p className="mt-1 text-xs text-red-400">
                                    {errors.customerName.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Customer Phone
                            </label>
                            <input
                                {...register("customerPhone")}
                                placeholder="Enter phone number"
                                className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                            />
                            {errors.customerPhone && (
                                <p className="mt-1 text-xs text-red-400">
                                    {errors.customerPhone.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Warehouse
                            </label>
                            <select
                                {...register("warehouseId")}
                                className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                            >
                                <option value="">Select warehouse</option>
                                {warehouses.map((warehouse) => (
                                    <option key={warehouse._id} value={warehouse._id}>
                                        {warehouse.name}
                                    </option>
                                ))}
                            </select>
                            {errors.warehouseId && (
                                <p className="mt-1 text-xs text-red-400">
                                    {errors.warehouseId.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Initial Order Status
                            </label>
                            <select
                                {...register("status")}
                                className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                            >
                                <option value={OrderStatus.PENDING}>Pending</option>
                                <option value={OrderStatus.DELIVERED}>Delivered</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Order Items */}
                <div className="rounded-xl border border-[#25313D] bg-[#111B25] p-5">

                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="font-semibold text-white">
                            Order Products
                        </h2>

                        <button
                            type="button"
                            onClick={() => append({ productId: "", quantity: 1 })}
                            className="flex items-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-2 text-sm text-cyan-400 transition hover:bg-cyan-500/20"
                        >
                            <Plus size={16} />
                            Add Product
                        </button>
                    </div>

                    <div className="space-y-4">
                        {fields.map((field, index) => (
                            <div
                                key={field.id}
                                className="grid items-start gap-4 rounded-lg border border-[#25313D] bg-[#0B1118] p-4 md:grid-cols-[1fr_150px_40px]"
                            >

                                <div>
                                    <label className="mb-2 block text-sm text-slate-300">
                                        Product
                                    </label>

                                    <select
                                        {...register(`items.${index}.productId`)}
                                        className="w-full rounded-lg border border-[#2A3036] bg-[#111B25] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                                    >
                                        <option value="">Select product</option>

                                        {products.map((product) => (
                                            <option key={product._id} value={product._id}>
                                                {product.name} ({product.sku}) - Rs. {product.sellPrice}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.items?.[index]?.productId && (
                                        <p className="mt-1 text-xs text-red-400">
                                            {errors.items[index].productId.message}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-300">
                                        Quantity
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        {...register(`items.${index}.quantity`)}
                                        className="w-full rounded-lg border border-[#2A3036] bg-[#111B25] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                                    />

                                    {errors.items?.[index]?.quantity && (
                                        <p className="mt-1 text-xs text-red-400">
                                            {errors.items[index].quantity.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    disabled={fields.length === 1}
                                    onClick={() => remove(index)}
                                    className="mt-8 flex h-9 w-9 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>
                        ))}
                    </div>

                    {errors.items?.message && (
                        <p className="mt-2 text-xs text-red-400">
                            {errors.items.message}
                        </p>
                    )}
                </div>

                {/* Order Summary */}
                <div className="rounded-xl border border-[#25313D] bg-[#111B25] p-5">

                    <h2 className="mb-5 font-semibold text-white">
                        Order Summary
                    </h2>

                    <div className="max-w-sm space-y-4">

                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Discount (%)
                            </label>
                            <input
                                type="number"
                                min="0"
                                max="100"
                                step="any"
                                {...register("discount")}
                                className="w-full rounded-lg border border-[#2A3036] bg-[#0B1118] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
                            />
                            {errors.discount && (
                                <p className="mt-1 text-xs text-red-400">
                                    {errors.discount.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2 border-t border-[#25313D] pt-4 text-sm">
                            <div className="flex justify-between text-slate-400">
                                <span>Subtotal</span>
                                <span>Rs. {subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-slate-400">
                                <span>Discount</span>
                                <span>Rs. {discountAmount.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between border-t border-[#25313D] pt-3 text-base font-semibold text-white">
                                <span>Total</span>
                                <span>Rs. {total.toFixed(2)}</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Error */}
                {errorMessage && (
                    <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                        {errorMessage}
                    </p>
                )}

                {/* Submit */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Creating Order..." : "Create Order"}
                    </button>
                </div>

            </form>
        </div>
    );
};

export default CreateOrderPage;