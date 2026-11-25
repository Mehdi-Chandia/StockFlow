import api from "../../../services/api"
import type { PoFilters, PurchaseOrderStatus } from "../types/PurchaseOrder";

// get POs handler
export const getPOs= async (filters: PoFilters, page: number, limit: number)=>{
    const response= await api.get("/purchase-order/list",{
        params:{
            search: filters.search ,
            status: filters.status,
            warehouseId: filters.warehouseId,
            page,
            limit,
        }
    })

    return response.data;
}

// get single PO handler
export const getPO= async(poId: string)=>{
    const response= await api.get(`/purchase-order/${poId}`)

    return response.data;
}

// submit status handler
export const submitPO= async (poId: string)=>{
    const response= await api.patch(`/purchase-order/${poId}/submit`)

    return response.data;
}

// cancel status handler
export const cancelPO= async (poId: string)=>{
    const response= await api.patch(`/purchase-order/${poId}/cancel`)

    return response.data;
}

// approve status handler
export const approvePO= async (poId: string)=>{
    const response= await api.patch(`/purchase-order/${poId}/approve`)

    return response.data;
}