
export interface InvoiceFilters{
    search: string,
    warehouseId: string,
    issuedBy: string
}

export type orderType={
    productId: string,
    quantity: number,
    unitPrice: number,
    subTotal: number,
    sku: string
}

export interface IInvoice{
    _id?: string,
    orderId: string,
    customerName: string,
    customerPhone?: string,
    invoiceId: string,
    warehouseId: string,
    items: orderType[],
    subtotal: number,
    discount: number,
    total: number,
    issuedBy: string,
    createdAt?: Date,
    updatedAt?: Date
}

export interface InvoiceStats{
    totalInvoices: number,
    totalBilled: number,
    totalDiscounts: number,
    averageInvoice: number
}