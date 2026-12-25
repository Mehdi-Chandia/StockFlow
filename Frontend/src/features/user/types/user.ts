export interface IUser{
    _id?:string
    empID:string;
    firstName:string;
    lastName:string;
    email:string;
    password:string;
    role:UserRole;
    warehouse?:string;
    status:UserStatus;
    mustChangePassword:boolean;
    createdBy?:string;
    lastLogin?:Date;
    avatar?:string;
    resetPasswordToken?:string | null;
    otpCode?:string | null;
    otpExpiresIn?:Date | null;
    resetPasswordExpiresIn?:Date | null;
    createdAt?:Date;
    updatedAt?:Date
}

export enum UserRole {
    ADMIN = "ADMIN",
    MANAGER = "MANAGER",
    WORKER = "WORKER",
    SALES_MANAGER = "SALES_MANAGER",
    ACCOUNTANT = "ACCOUNTANT",
}

export enum UserStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    BLOCKED = "BLOCKED",
}

export interface UserFilters{
    search: string,
    warehouseId: string,
    status: UserStatus | "",
    role: UserRole | ""
}

export interface UserStats{
    totalUsers: number,
      activeUsers: number,
      inactiveUsers: number,
      newUsersLastMonth: number
}