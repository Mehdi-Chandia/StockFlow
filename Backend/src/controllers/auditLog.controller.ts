import type { Request, Response } from "express";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import ApiError from "../utils/ApiError.js";
import AuditLog from "../models/auditLog.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import { pagination } from "../utils/pagination.js";
import mongoose from "mongoose";
import { AuditAction, AuditEntityType } from "../enums/auditLog.enum.js";



export const getAudit= AsyncHandler(async (req:Request, res:Response)=>{
    const {auditId}= req.params;

    if (!auditId) {
        throw new ApiError(400, "audit ID not found")
    }

    const audit= await AuditLog.findById(auditId);

    if (!audit) {
        throw new ApiError(400, "invalid audit ID")
    }

    return res.status(200).json(
        new ApiResponse(200, "audit log found", audit)
    )
})

export const getAudits= AsyncHandler(async (req:Request, res:Response)=>{
    const {entityType, action, search, date_range,  performedBy}= req.query;

    const{limit, page, skip}= pagination({
        Page:req.query.page?.toString(), 
        Limit:req.query.limit?.toString()
    })


    if (entityType && !Object.values(AuditEntityType).includes(entityType as AuditEntityType)) {
        throw new ApiError(400, "invalid audit entity type")
    }
    if (action && !Object.values(AuditAction).includes(action as AuditAction)) {
        throw new ApiError(400, "invalid audit action type")
    }
    if (performedBy && !mongoose.isValidObjectId(performedBy)) {
        throw new ApiError(400, "invalid mongoose ID of performed by entity")
    }

    const filter: Record<string, unknown>={}

    if (entityType) {
        filter.entityType= entityType
    }
    if (performedBy) {
        filter.performedBy= performedBy
    }
    if (action) {
        filter.action= action;
    }
    if (date_range) {
        filter.createdAt= date_range;
    }

    if (search) {
        const searchTerm= search.toString().trim()

        filter.$or=[
            {entityId: { $regex: searchTerm, $options: "i" }},
            {reason: { $regex: searchTerm, $options: "i" }},
        ]
    }

    const audits= await AuditLog.find(filter)
    .populate("entityId")
    .populate("performedBy", "firstName lastName empId")
    .sort({createdAt: -1})
    .skip(skip)
    .limit(limit)

    const totalRecords= await AuditLog.countDocuments(filter)
    const totalPages= Math.ceil(totalRecords/limit)
    const hasNextPage= page < totalPages
    const hasPrevPage= page > 1
    
    const data={
        audits,
        pagination:{
            totalRecords,
            totalPages,
            currentPage: page,
            hasNextPage,
            hasPrevPage,
            page,
            limit
        }
    }

    return res.status(200).json(
        new ApiResponse(200, audits.length > 0 ? "audit logs found" : "no audits found", data)
    )
})