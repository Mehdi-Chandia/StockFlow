import api from "../../../services/api"
import { PurchaseOrderStatus } from "../../purchaseOrder/types/PurchaseOrder";
import type { filters } from "../types/shipment";


// list shipment
export const listShipments= async (filters: filters, page: number, limit: number)=>{
    const response= await api.get("/shipment/list",{
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            page,
            limit
        }
    })

    return response.data;
}

// get shipment by id 
export const getShipment= async (shipementId: string)=>{
    const response= await api.get(`/shipment/${shipementId}`)

    return response.data;
}

// get received POs to list for shipments
export const getPOsForShipment= async(filters: filters, page: number, limit: number)=>{
    const response= await api.get("/purchase-order/list",{
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            page,
            limit,
            status: PurchaseOrderStatus.APPROVED
        }
    })

    return response.data;
}

type itemType={
            productId: string,
            receivedQty: number,
            damagedQty: number,
            note: string
}

interface RevShipment{
    purchaseOrderId: string,
    items: itemType[],
    receivedAt: Date
}

// receive shipment
export const receiveShipment= async (data: RevShipment)=>{
    const response= await api.post("/shipment/receive", data)

    return response.data;
}

// get shipment stats
export const getShipmentStats= async ()=>{
    const response= await api.get("/shipment/stats")

    return response.data;
}