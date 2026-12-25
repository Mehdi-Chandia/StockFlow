export enum AuditAction {
    CREATE = "CREATE",
    UPDATE = "UPDATE",
    DELETE = "DELETE",
    BLOCK = "BLOCK",
    UNBLOCK = "UNBLOCK",
    CANCEL = "CANCEL",
}

export enum AuditEntityType {
    USER = "USER",
    PRODUCT = "PRODUCT",
    WAREHOUSE = "WAREHOUSE",
    INVENTORY = "INVENTORY",
    ORDER = "ORDER",
    INVOICE = "INVOICE",
    STOCK_MOVEMENT = "STOCK_MOVEMENT",
    PURCHASE_ORDER = "PURCHASE_ORDER",
    SHIPMENT=  "SHIPMENT",
    SUPPLIER= "SUPPLIER"
}

type auditChanges={
    old: unknown,
    new: unknown
}

export interface IAuditLog{
    _id?: string,
    action: AuditAction,
    entityType: AuditEntityType,
    entityId: string,
    performedBy: string,
    reason: string,
    changes?: Record<string, auditChanges>,
    createdAt?: Date,
    updatedAt?: Date

}

export interface AuditLogFilters{
    search: string,
    action: AuditAction | "",
    performedBy: string,
    entityType: AuditEntityType | "",
    date_range: Date | ""
}