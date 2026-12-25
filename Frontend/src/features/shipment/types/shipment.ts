
export interface ShipmentStats{
    totalShipments: number,
    totalReceivedItems: number,
    totalDamagedItems: number,
    thisMonthShipments: number
}

export interface filters{
    search: string,
    warehouseId: string
}

// Product details nested inside each shipment item
export interface IShipmentProduct {
    _id: string;
    name: string;
    sku?: string;
}

export interface IShipmentItem {
    productId: string;
    product: IShipmentProduct;
    expectedQty: number;
    receivedQty: number;
    damagedQty: number;
    missingQty: number;
    usableQty: number;
    note: string
}

// Shipment document returned by aggregation
export interface IShipment {
    _id: string;
    shipmentNumber: string;
    purchaseOrderId: string;

    PoDetails: {
        _id: string;
        poId: string;
    };

    SupplierDetails: {
        _id: string;
        name: string;
    };

    WareHouseDetails: {
        _id: string;
        name: string;
    };

    items: IShipmentItem[];

    receivedAt: string;
    createdAt: string;
}

export interface IShipmentPagination {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
    hasPrevPage: boolean;
    hasNextPage: boolean;
}

export interface IShipmentListResponse {
    shipments: IShipment[];
    pagination: IShipmentPagination;
}


type shipmentItemtype={
    productId: string,
    expectedQty: number,
    receivedQty: number,
    damagedQty: number,
    missingQty: number,
    usableQty: number,
    note: string
}

export interface IIShipment{
    _id?: string,
    shipmentNumber: string,
    supplierId: string,
    purchaseOrderId: string,
    warehouseId: string,
    items: shipmentItemtype[],
    receivedBy: string,
    receivedAt: Date,
    createdAt?: Date,
    updatedAt?: Date,
}