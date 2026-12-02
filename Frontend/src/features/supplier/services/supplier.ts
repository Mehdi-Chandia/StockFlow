import api from "../../../services/api"
import type { SupplierFilters, SupplierStatus } from "../types/supplier";


// get suppliers without pagination
export const getSuppliers= async ( )=>{
    const response= await api.get("/supplier/list");

    return response;
}

// get supplier
export const getSupplier= async (supplierId: string)=>{
    const response= await api.get(`/supplier/${supplierId}`)

    return response.data;
}

// update status
export const updateSupplierStatus= async (supplierId: string, status: SupplierStatus)=>{
    const response= await api.patch(`/supplier/${supplierId}/status/update`)

    return response.data;
}

// get suppliers with pagination
export const listSuppliers=async (filters: SupplierFilters, page: number, limit: number)=>{
    const response= await api.get("/supplier/list", {
        params:{
            search: filters.search,
            status: filters.status,
            category: filters.category,
            page,
            limit
        }
    })

    return response.data;
}