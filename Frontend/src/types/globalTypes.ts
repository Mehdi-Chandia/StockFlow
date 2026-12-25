export interface Pagination {
    totalRecords: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    currentPage: number;
    limit: number;
    page?: number
}

export interface DashboardStats{
    totoalProds: number,
    totalShipments: number,
    totalOrders: number
}