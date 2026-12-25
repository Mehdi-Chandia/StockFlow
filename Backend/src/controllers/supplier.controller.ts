import type { Request, Response } from "express";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { getSuppliersValidationSchema, supplierValidationSchema } from "../validations/supplier.validation.js";
import { formatZodErrors } from "../utils/formatZodErrors.js";
import ApiError from "../utils/ApiError.js";
import Supplier from "../models/supplier.model.js";
import { SupplierCategory, SupplierStatus } from "../enums/supplier.enum.js";
import ApiResponse from "../utils/ApiResponse.js";
import { updateSupplierValidationSchema } from "../validations/supplier.validation.js";
import { pagination } from "../utils/pagination.js";
import mongoose from "mongoose";
import type { IAuditLog } from "../models/auditLog.model.js";
import { AuditAction, AuditEntityType } from "../enums/auditLog.enum.js";
import { createAuditLog } from "../utils/auditLog/createAuditLog.js";


// create supplier
export const createSupplier= AsyncHandler(async (req: Request, res: Response)=>{
    const {name, email, phone, address, city, categories, companyName}= req.body;

    const validation= supplierValidationSchema.safeParse(req.body);

    if (!validation.success) {
        const errors= formatZodErrors(validation.error)

        throw new ApiError(400, "validation failed", errors)
    }

    const newSupplier= await Supplier.create({
        name,
        email,
        address,
        phone,
        city,
        categories,
        companyName,
        createdBy: req.user.id,
        status: SupplierStatus.ACTIVE
    })

    if (!newSupplier) {
        throw new ApiError(500, "error while creating new Supplier")
    }

    const auditLogData={
        action: AuditAction.CREATE,
        entityType: AuditEntityType.SUPPLIER,
        entityId: newSupplier._id,
        reason: "created a new supplier ",
        performedBy: req.user.id,
    }

    await createAuditLog(auditLogData);

    return res.status(201).json(
        new ApiResponse(201, "new Supplier created", newSupplier)
    )

})

// get supplier
export const getSupplier= AsyncHandler(async (req: Request, res: Response)=>{
    const {supplierId}= req.params;

    if (!supplierId) {
        throw new ApiError(400, "supplierId is required")
    }

    if (!mongoose.isValidObjectId(supplierId)) {
    throw new ApiError(400, "invalid supplier ID");
    }

    const supplier= await Supplier.findById(supplierId);

    if (!supplier) {
        throw new ApiError(404, "supplier not found")
    }   

    return res.status(200).json(
        new ApiResponse(200, "supplier found", supplier)
    )
});

// update status
export const updateStatus= AsyncHandler(async (req: Request, res: Response)=>{
    const {supplierId}= req.params; 
    const {status}= req.body;

    if (status && !Object.values(SupplierStatus).includes(status as SupplierStatus)) {
        throw new ApiError(400, "invalid status type")
    }

    if (!supplierId) {
        throw new ApiError(400, "supplierId is required")
    }

    const supplier= await Supplier.findById(supplierId);
    const oldStatus= supplier?.status;

    if (!supplier) {
        throw new ApiError(404, "supplier not found")
    }

    supplier.status= status;

    await supplier.save();

    const auditLogData={
        action: AuditAction.BLOCK,
        entityType: AuditEntityType.SUPPLIER,
        entityId: supplier._id,
        reason: "inactivated a supplier ",
        performedBy: req.user.id,
        changes:{
            status:{
                old: oldStatus,
                new: status
            }
        }
    }

    await createAuditLog(auditLogData)

    return res.status(200).json(
        new ApiResponse(200, "status updated successfully", supplier)
    )
});

// update supplier
export const updateSupplier= AsyncHandler(async (req: Request, res: Response)=>{
    const {supplierId}= req.params;

    if (!supplierId) {
        throw new ApiError(400, "supplierId is required")
    }

    const validation= updateSupplierValidationSchema.safeParse(req.body);

    if (!validation.success) {
        const errors= formatZodErrors(validation.error) 

        throw new ApiError(400, "validation failed", errors)
    }

    const supplier= await Supplier.findByIdAndUpdate(
        supplierId,
        {
            $set: validation.data
        },{new: true}
    );

    if (!supplier) {
        throw new ApiError(404, "supplier not found")
    }

    const auditLogData={
        action: AuditAction.UPDATE,
        entityType: AuditEntityType.SUPPLIER,
        entityId: supplier._id,
        reason: "updated a supplier ",
        performedBy: req.user.id,
    }

    await createAuditLog(auditLogData);

    return res.status(200).json(
        new ApiResponse(200, "supplier updated", supplier)
    )
})

// get suppliers with pagination and filtering
export const getSuppliers= AsyncHandler(async (req: Request, res: Response)=>{
    const {search, category, status}= req.query;

    if (status && !Object.values(SupplierStatus).includes(status as SupplierStatus)) {
        throw new ApiError(400, "invalid status type")
    }

    if (category && !Object.values(SupplierCategory).includes(category as SupplierCategory)) {
        throw new ApiError(400, "invalid category type")
    }

    const {page, limit, skip}= pagination({
        Page:req.query.page?.toString(), 
        Limit:req.query.limit?.toString()
    })

    const filter:Record<string, unknown>={};

    if (status) {
        filter.status= status
    }
    if (category) {
        filter.categories= category
    }

    if (search) {
        const searchTerm= search.toString().trim()

        filter.$or=[
            {city: { $regex: searchTerm, $options: "i" }},
            {companyName: { $regex: searchTerm, $options: "i" }},
            {name: { $regex: searchTerm, $options: "i" }}
        ]
    }

    const suppliers= await Supplier.find(filter)
    .sort({createdAt: -1})
    .skip(skip)
    .limit(limit)

    const totalRecords= await Supplier.countDocuments(filter)
    const totalPages= Math.ceil(totalRecords/limit)
    const hasNextPage= page < totalPages;
    const hasPrevPage= page > 1

    const data={
        suppliers,
        pagination:{
            totalRecords,
            totalPages,
            hasNextPage,
            hasPrevPage,
            currentPage: page,
            limit
        }
    }

    return res.status(200).json(
        new ApiResponse(200, suppliers.length > 0 ? "suppliers found" : "suppliers not found", data)
    )

})
 
// get stats
export const getStats= AsyncHandler(async (req:Request, res:Response)=>{
    const stats= await Supplier.aggregate([
        {
            $group:{
                _id: null,

                totalSupp:{
                    $sum:1
                },

                activeSupp:{
                    $sum:{
                        $cond:[
                            {$eq: ["$status", "ACTIVE"]},
                            1,
                            0
                        ]
                    }
                },
                inactiveSupp:{
                    $sum:{
                        $cond:[
                            {$eq: ["$status", "INACTIVE"]},
                            1,
                            0
                        ]
                    }
                },

                totalCategories:{
                    $sum: 1
                }
            }
        }
    ])

    const result= stats[0] || {
        totalSupp: 0,
        activeSupp: 0,
        inactiveSupp: 0,
        totalCategories: 0
    }

    return res.json(
        new ApiResponse(200, "supplier stats calculated", result)
    )
})
