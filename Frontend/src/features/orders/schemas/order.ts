import { z } from "zod";
import { OrderStatus } from "../types/order";

export const createOrderValidation = z.object({
    customerName: z.string().min(1, "Customer name is required"),
    customerPhone: z.string().min(1, "Customer phone is required"),
    warehouseId: z.string().min(1, "Please select a warehouse"),
    discount: z.coerce.number().min(0).max(100),
    status: z.enum(OrderStatus).optional(),
    items: z.array(
        z.object({
            productId: z.string().min(1, "Please select a product"),
            quantity: z.coerce.number().int().positive("Quantity must be greater than 0")
        })
    ).min(1, "Add at least one product")
});

export type CreateOrderData = z.infer<typeof createOrderValidation>;