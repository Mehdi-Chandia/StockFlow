import type { Request, Response } from "express";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Invoice from "../models/invoice.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import { pagination } from "../utils/pagination.js";
import mongoose from "mongoose";


export const getInvoice= AsyncHandler(async (req:Request, res:Response)=>{
    const {invoiceId}= req.params;

    if (!invoiceId) {
        throw new ApiError(400, "invoice id not found")
    }

    const invoice= await Invoice.findById(invoiceId)

    if (!invoice) {
        throw new ApiError(400, "invalid invoice Id")
    }

    return res.status(200).json(
        new ApiResponse(200, "invoice found", invoice)
    )
})

// get the invoices with pagination and filtering
export const getInvoices= AsyncHandler(async (req: Request, res: Response)=>{
    const {warehouseId, issuedBy, search}= req.query;

    const {page, limit, skip}= pagination({
        Page:req.query.page?.toString(), 
        Limit:req.query.limit?.toString()
    });

    if ((warehouseId && !mongoose.isValidObjectId(warehouseId)) || 
        (issuedBy && !mongoose.isValidObjectId(issuedBy))) {
        throw new ApiError(400, "invalid IDs")
    }

    const filter: Record<string, unknown>={};

    if (warehouseId) {
        filter.warehouseId= warehouseId
    }
    if (issuedBy) {
        filter.issuedBy= issuedBy
    }

    if (search) {
    const searchTerm = search.toString().trim();

    const escapedSearch = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

    filter.$or = [
        { orderId: { $regex: escapedSearch, $options: "i" } },
        { invoiceId: { $regex: escapedSearch, $options: "i" } },
        { customerName: { $regex: escapedSearch, $options: "i" } }
    ];
  }

    const invoices= await Invoice.find(filter)
    .populate("warehouseId", "name, _id")
    .sort({createdAt: -1})
    .skip(skip)
    .limit(limit)

    const totalRecords= await Invoice.countDocuments(filter)
    const totalPages= Math.ceil(totalRecords/limit);
    const hasPrevPage= page > 1;
    const hasNextPage= page < totalPages;

    const data={
        invoices,
        pagination:{
        page,
        limit,
        totalRecords,
        totalPages,
        hasNextPage,
        hasPrevPage
        }
    }

    return res.status(200).json(
        new ApiResponse(200, "invoices found ", data)
    )
})

// get stats
export const getInvoiceStats = AsyncHandler(async (req: Request, res: Response) => {
    const stats = await Invoice.aggregate([
        {
            $group: {
                _id: null,

                totalInvoices: {
                    $sum: 1
                },

                totalBilled: {
                    $sum: "$total"
                },

                totalDiscounts: {
                    $sum: "$discount"
                },

                averageInvoice: {
                    $avg: "$total"
                }
            }
        }
    ]);

    const result = stats[0] || {
        totalInvoices: 0,
        totalBilled: 0,
        totalDiscounts: 0,
        averageInvoice: 0
    };

    return res.status(200).json(
        new ApiResponse(200, "Invoice statistics calculated", result)
    );
});