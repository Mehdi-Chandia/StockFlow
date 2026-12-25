import api from "../../../services/api";
import type { StockMovFilters } from "../types/stockMovement";

// list stock movements
export const listStockMovs= async (filters: StockMovFilters, page: number, limit: number)=>{
    const response= await api.get("/stock-movements/list", {
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            type: filters.type,
            reason: filters.reason,
            performedBy: filters.performedBy,
            date_range: filters.date_range,
            page,
            limit
        }
    })

    return response.data;
}

// get stock mov
export const getStockMov= async (id: string)=>{
    const response = await api.get(`/stock-movements/${id}`)

    return response.data;
}