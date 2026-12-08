
import z from "zod";
import { SupplierCategory } from "../types/supplier";

export const createSupplierSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),
  email: z.email("Enter a valid email address"),
  phone: z.string().min(7, "Enter a valid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  categories: z.array(z.enum(SupplierCategory)).min(
    1,
    "Select at least one category"
  ),
  companyName: z.string().min(2, "Company name is required"),
});

export type CreateSupplierData = z.infer<typeof createSupplierSchema>;
