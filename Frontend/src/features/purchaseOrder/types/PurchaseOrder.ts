
export interface PoStats{
    totalPO: number,
    pendingPO: number,
    cancelledPO: number ,
    receivedPO: number
}

export interface PoFilters{
    search: string,
    warehouseId: string,
    status: PurchaseOrderStatus | ""
}


export enum PurchaseOrderStatus{
    DRAFT= "DRAFT",
    SUBMITTED="SUBMITTED",
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    CANCELLED = "CANCELLED",
    RECEIVED = "RECEIVED"
} 

export type itemType={
    productId: string,
    quantity: number
}

export interface IPurchaseOrder{
    _id?: string,
    poId: string,
    warehouseId: string,
    supplierId: string,
    createdBy: string,
    items: itemType[],
    expectedAt: Date,
    status: PurchaseOrderStatus,
    createdAt?: Date,
    updatedAt?: Date
}


export interface IPurchaseOrderList extends IPurchaseOrder {
    supplierDetails: {
        _id: string;
        name: string;
    };

    warehouseDetails: {
        _id: string;
        name: string;
        city?: string;
    };

    productDetails: {
        _id: string;
        name: string;
        sku: string;
    }[];
}

export interface POPagination {
    totalRecords: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    currentPage: number;
    limit: number;
}

export interface POListResponse {
    POs: IPurchaseOrderList[];
    pagination: POPagination;
}