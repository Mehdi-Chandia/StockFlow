
export interface OrderStats{
    totalOrders: number,
    pendingOrders: number,
    cancelledOrders: number,
    deliveredOrders: number
}

export enum OrderStatus{
    PENDING= "PENDING",
    DELIVERED= "DELIVERED",
    CANCELLED= "CANCELLED"
}

export interface OrderFilters{
    search: string,
    warehouseId: string,
    status: OrderStatus | ""
}


export type orderType={
    productId: string,
    quantity: number,
    unitPrice: number,
    subTotal: number,
    sku: string
}

export interface IOrder{
    _id?: string,
    orderId: string,
    customerName: string,
    customerPhone?: string,
    orderItems:orderType[],
    warehouseId: string,
    salesManager: string,
    subtotal: number,
    discount: number,
    status:OrderStatus,
    total: number,
    createdAt?: Date,
    updatedAt?: Date,
}
