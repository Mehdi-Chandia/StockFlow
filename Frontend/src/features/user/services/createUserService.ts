import api from "../../../services/api";
import type { createUserData } from "../schemas/createUserSchema";
import type { UserFilters, UserStatus } from "../types/user";

// create user
export const createUser=async (data: createUserData)=>{
    const response= await api.post("/auth/create", data)

    return response.data;
}

// list all the managers
export const getManagers= async ()=>{
    const response= await api.get("/auth/list-managers")

    return response.data;
}

// update user status
export const updateStatus = async(userId: string, status: UserStatus)=>{
    const response= await api.patch(`/auth/${userId}/status-update`, {status})

    return response.data;
}

// list users
export const listUsers= async (filters: UserFilters, page: number, limit: number)=>{
    const response = await api.get("/auth/list", {
        params:{
            search: filters.search,
            warehouseId: filters.warehouseId,
            role: filters.role,
            status: filters.status,
            page,
            limit
        }
    })

    return response.data;
}

// list users for other use rather than its own module
export const getUsers= async ()=>{
    const response = await api.get("/auth/list")

    return response.data;
}

// get user
export const getUser= async (userId: string)=>{
    const response= await api.get(`/auth/${userId}`)

    return response.data;
}

// get user stats
export const getUserStats= async ()=>{
    const response = await api.get("/auth/stats")

    return response.data
}