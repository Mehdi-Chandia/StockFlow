
export enum StockMovementReason {
    PURCHASE = "PURCHASE",
    SALE = "SALE",
    TRANSFER = "TRANSFER",
    ADJUSTMENT = "ADJUSTMENT",
    RETURN = "RETURN",
    DAMAGE = "DAMAGE",
    LOSS = "LOSS"
}

export enum StockMovementType {
    IN = "IN",
    OUT = "OUT",
    TRANSFER = "TRANSFER"
}

export enum StockMovementReferenceType{
    PURCHASE= "PURCHASE",
    ORDER= "ORDER",
    TRANSFER= "TRANSFER",
    ADJUSTMENT= "ADJUSTMENT",
    RETURN= "RETURN"
}

export interface IStockMovement{
    _id?: string,
    productId: string,
    type: StockMovementType
    movementQty: number,
    warehouseId?: string,
    fromWareHouseId?:string,
    toWareHouseId?: string,
    quantityBefore: number,
    quantityAfter: number,
    performedBy: string,
    reason: StockMovementReason,
    referenceType?: StockMovementReferenceType,
    referenceId?:string,
    createdAt?: Date,
    updatedAt?: Date

}

export interface StockMovFilters{
    search: string,
    warehouseId: string,
    reason: StockMovementReason | "",
    performedBy: string,
    type: StockMovementType | "",
    date_range: Date | ""
}