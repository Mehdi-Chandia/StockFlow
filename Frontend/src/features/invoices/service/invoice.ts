import api from "../../../services/api";
import type { InvoiceFilters } from "../types/invoice";

// list invoices
export const getInvoices= async (filters: InvoiceFilters, page: number, limit: number)=>{
    const response= await api.get("/invoice/list", {
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            issuedBy: filters.issuedBy,
            page,
            limit
        }
    })

    return response.data;
}

// get invoice
export const getInvoice= async (invoiceId: string)=>{
    const response= await api.get(`/invoice/${invoiceId}`)

    return response.data;
}

// get stats
export const getInvoiceStats= async ()=>{
    const response= await api.get("/invoice/stats")

    return response.data;
}
