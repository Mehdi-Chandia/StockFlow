import api from "../../../services/api";
import type { CreateOrderData } from "../schemas/order";
import type { OrderFilters } from "../types/order";

// list orders
export const getOrders= async (filters: OrderFilters, page: number, limit: number)=>{
    const response= await api.get("/orders/list", {
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            status: filters.status,
            page,
            limit
        }
    })

    return response.data
}

// handle Delivered Order
export const deliveredOrder= async (orderId: string)=>{
    const response= await api.patch(`/orders/${orderId}/delivered`)

    return response.data;
}

// handle cancel order
export const cancelOrder= async (orderId: string)=>{
    const response= await api.patch(`/orders/${orderId}/cancel`)

    return response.data;
}

// create order handler
export const createOrder= async (data: CreateOrderData)=>{
    const response= await api.post("/orders/create", data)

    return response.data;
}

// get single order
export const getOrder= async (orderId: string)=>{
    const response= await api.get(`/orders/${orderId}`)

    return response.data;
}

// get stats
export const getOrderStats= async ()=>{
    const response= await api.get("/orders/stats")

    return response.data;
}