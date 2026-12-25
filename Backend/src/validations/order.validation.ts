import { z} from "zod"
import { OrderStatus } from "../enums/order.enum.js"

export const orderValidationSchema=z.object({
  customerName: z.string(),
  customerPhone: z.string(),
  warehouseId: z.string(),
  discount: z.number().positive(),
  status: z.enum(OrderStatus).optional()
    
})
