
export interface SupplierStats{
  totalSupp: number,
  activeSupp: number,
  inactiveSupp: number,
  totalCategories: number
}

export interface SupplierFilters{
    search: string,
    status:SupplierStatus | "",
    category: SupplierCategory | ""
}

export enum SupplierCategory {
  ELECTRONICS = "ELECTRONICS",
  COMPUTERS = "COMPUTERS",
  NETWORKING = "NETWORKING",
  OFFICE_SUPPLIES = "OFFICE_SUPPLIES",
  FURNITURE = "FURNITURE",
  HARDWARE = "HARDWARE",
  PACKAGING = "PACKAGING",
  INDUSTRIAL = "INDUSTRIAL",
  CLEANING = "CLEANING",
  OTHER = "OTHER"
}

export enum SupplierStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE"
}

export interface ISupplier{
    _id?: string,
    name: string,
    email: string,
    address: string,
    phone: string,
    city: string,
    companyName: string,
    categories: SupplierCategory[],
    status: SupplierStatus,
    createdBy: string,
    createdAt?: Date,
    updatedAt?: Date
}

export interface SupplierPagination{
    totalRecords: number,
    page: number,
    limit: number,
    totalPages: number,
    hasNextPage: boolean,
    hasPrevPage: boolean
}