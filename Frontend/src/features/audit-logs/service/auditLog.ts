import api from "../../../services/api";
import type { AuditLogFilters } from "../types/auditLog";

// list audit logs
export const listAuditLogs= async(filters: AuditLogFilters, page: number, limit: number)=>{
    const response= await api.get("/audit-logs/list", {
        params:{
            search: filters.search,
            action: filters.action,
            entityType: filters.entityType,
            date_range: filters.date_range,
            performedBy: filters.performedBy,
            page,
            limit
        }
    })

    return response.data;
}

// list audit logs for other use
export const getAuditLogs= async ()=>{
    const response= await api.get("/audit-logs/list")

    return response.data;
}

// get sinlge audit log
export const getAuditLog= async (auditId: string)=>{
    const response= await api.get(`/audit-logs/${auditId}`)

    return response.data;
}