import type { Request, Response } from "express";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import ApiError from "../utils/ApiError.js";
import {
  purchaseOrderValidationSchema,
  updatePurchaseOrderValidationSchema,
} from "../validations/purchaseOrder.validation.js";
import { formatZodErrors } from "../utils/formatZodErrors.js";
import PurchaseOrder from "../models/purchaseOrder.model.js";
import { generatePOID } from "../utils/generatePoId.js";
import { PurchaseOrderStatus } from "../enums/purchaseOrder.enum.js";
import { AuditAction, AuditEntityType } from "../enums/auditLog.enum.js";
import { createAuditLog } from "../utils/auditLog/createAuditLog.js";
import ApiResponse from "../utils/ApiResponse.js";
import { pagination } from "../utils/pagination.js";
import mongoose, { type PipelineStage } from "mongoose";

// create purchase order
export const createPurchaseOrder = AsyncHandler(
  async (req: Request, res: Response) => {
    const { warehouseId, supplierId, expectedAt, items } = req.body;

    if (items.length === 0) {
      throw new ApiError(400, "items can't be empty");
    }

    const validation = purchaseOrderValidationSchema.safeParse(req.body);

    if (!validation.success) {
      const errors = formatZodErrors(validation.error);

      throw new ApiError(400, "validation failed ", errors);
    }

    const poId = generatePOID();

    const newPO = await PurchaseOrder.create({
      poId,
      warehouseId,
      supplierId,
      items,
      createdBy: req.user.id,
      expectedAt,
      status: PurchaseOrderStatus.DRAFT,
    });

    if (!newPO) {
      throw new ApiError(500, "error while creating PO");
    }

    const auditLogData = {
      action: AuditAction.CREATE,
      entityType: AuditEntityType.PURCHASE_ORDER,
      entityId: newPO._id,
      reason: "created new purchase order",
      performedBy: req.user.id,
    };

    await createAuditLog(auditLogData);

    return res
      .status(201)
      .json(new ApiResponse(201, "purchase order created", newPO));
  },
);

// get PO by ID
export const getPurchaseOrder = AsyncHandler(
  async (req: Request, res: Response) => {
    const { poId } = req.params;

    if (!poId) {
      throw new ApiError(400, "PO ID not found");
    }

    const po = await PurchaseOrder.findById(poId)
    .populate("warehouseId", "name")
    .populate("items.productId", "name sku brand")

    if (!po) {
      throw new ApiError(400, "invalid po ID");
    }

    return res
      .status(200)
      .json(new ApiResponse(200, "purchase order found ", po));
  },
);

// get POs by filtering and pagination
export const getPurchaseOrders = AsyncHandler(
  async (req: Request, res: Response) => {
    const { warehouseId, status, search } = req.query;

    const { page, limit, skip } = pagination({
      Page: req.query.page?.toString(),
      Limit: req.query.limit?.toString(),
    });

    if (warehouseId && !mongoose.isValidObjectId(warehouseId)) {
      throw new ApiError(400, "invalid warehouse");
    }

    if (
      status &&
      !Object.values(PurchaseOrderStatus).includes(
        status as PurchaseOrderStatus,
      )
    ) {
      throw new ApiError(400, "invalid status type");
    }

    const filter: Record<string, unknown> = {};

    if (warehouseId) {
      filter.warehouseId = new mongoose.Types.ObjectId(warehouseId.toString());
    }
    if (status) {
      filter.status = status;
    }

    const testPOs = await PurchaseOrder.find(filter);

    // console.log("Filter:", filter);
    // console.log("POs found before aggregation:", testPOs.length);

    const pipeline: PipelineStage[] = [
      {
        $match: filter,
      },
      {
        $lookup: {
          from: "suppliers",
          localField: "supplierId",
          foreignField: "_id",
          as: "supplierDetails",
        },
      },
      {
        $lookup: {
          from: "warehouses",
          localField: "warehouseId",
          foreignField: "_id",
          as: "warehouseDetails",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "items.productId",
          foreignField: "_id",
          as: "productDetails",
        },
      },
      {
        $unwind: {
          path: "$warehouseDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $unwind: {
          path: "$supplierDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
    ];

 const searchTerm = search?.toString().trim();

if (searchTerm) {
    const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    pipeline.push({
        $match: {
            $or: [
                { poId: { $regex: escapedSearch, $options: "i" } },
                { "supplierDetails.name": { $regex: escapedSearch, $options: "i" } },
                { "productDetails.name": { $regex: escapedSearch, $options: "i" } },
                { "productDetails.sku": { $regex: escapedSearch, $options: "i" } },
            ],
        },
    });
}

    pipeline.push(
      { $sort: { createdAt: -1 } },
      { $facet: {
        data: [{ $skip: skip }, { $limit: limit }],
        totalCount: [{ $count: "totalRecords" }],
      },
    });

    const result = await PurchaseOrder.aggregate(pipeline);
    if (result.length === 0) {
      console.log("nothing found");
    } else {
      console.log("pos found ", result);
    }
    const purchaseOrders = result[0]?.data ?? [];
    const totalRecords = result[0]?.totalCount[0]?.totalRecords ?? 0;
    const totalPages = Math.ceil(totalRecords / limit);

    const data = {
      purchaseOrders,
      pagination: {
        totalRecords,
        totalPages,
        limit,
        skip,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return res.json(new ApiResponse(200, "PO found", data));
  },
);

// cancel PO
export const cancelPurchaseOrder = AsyncHandler(
  async (req: Request, res: Response) => {
    const { poId } = req.params;

    if (!poId) {
      throw new ApiError(400, "PO Id not found");
    }

    const po = await PurchaseOrder.findById(poId);
    if (!po) {
      throw new ApiError(400, "invalid PO Id");
    }

    const prevStatus = po.status;

    if (
      po.status === PurchaseOrderStatus.CANCELLED ||
      po.status === PurchaseOrderStatus.RECEIVED
    ) {
      throw new ApiError(400, "can't cancel the PO");
    }

    po.status = PurchaseOrderStatus.CANCELLED;
    await po.save();

    const auditLogData = {
      action: AuditAction.CANCEL,
      entityType: AuditEntityType.PURCHASE_ORDER,
      entityId: po._id,
      performedBy: req.user.id,
      reason: "cancelled the purchase order",
      changes: {
        status: {
          old: prevStatus,
          new: PurchaseOrderStatus.CANCELLED,
        },
      },
    };

    await createAuditLog(auditLogData);

    return res
      .status(200)
      .json(new ApiResponse(200, "purchase order cancelled ", po));
  },
);

// update purchase order
export const updatePurchaseOrder = AsyncHandler(
  async (req: Request, res: Response) => {
    const { poId } = req.params;

    if (!poId) {
      throw new ApiError(400, "purchase order ID not found");
    }

    const validation = updatePurchaseOrderValidationSchema.safeParse(req.body);

    if (!validation.success) {
      const errors = formatZodErrors(validation.error);

      throw new ApiError(400, "validation failed ", errors);
    }

    const updatedPO = await PurchaseOrder.findByIdAndUpdate(
      poId,
      {
        $set: validation.data,
      },
      { new: true },
    );

    if (!updatedPO) {
      throw new ApiError(500, "error while updating PO");
    }

    const auditLogData = {
      action: AuditAction.UPDATE,
      entityType: AuditEntityType.PURCHASE_ORDER,
      entityId: updatedPO._id,
      reason: "updated the purchase order ",
      performedBy: req.user.id,
    };

    await createAuditLog(auditLogData);

    return res
      .status(200)
      .json(
        new ApiResponse(200, "purchase order updated successfully ", updatedPO),
      );
  },
);

// approve PO
export const approvePurchaseOrder = AsyncHandler(
  async (req: Request, res: Response) => {
    const { poId } = req.params;

    if (!poId) {
      throw new ApiError(400, "PO ID not found");
    }

    const po = await PurchaseOrder.findById(poId);

    if (!po) {
      throw new ApiError(400, "invalid PO ID");
    }

    if (po.status !== PurchaseOrderStatus.PENDING) {
      throw new ApiError(400, "PO is already approved or cancelled");
    }

    po.status = PurchaseOrderStatus.APPROVED;
    await po.save();

    const auditLogData = {
      action: AuditAction.UPDATE,
      entityType: AuditEntityType.PURCHASE_ORDER,
      entityId: po._id,
      reason: "approved the purchase order ",
      performedBy: req.user.id,
      changes: {
        POstatus: {
          old: PurchaseOrderStatus.PENDING,
          new: PurchaseOrderStatus.APPROVED,
        },
      },
    };

    await createAuditLog(auditLogData);

    return res
      .status(200)
      .json(new ApiResponse(200, "PO approved successfully ", po));
  },
);

// submit PO
export const submitPurchaseOrder= AsyncHandler(async (req: Request, res: Response)=>{
  const {poId}= req.params;

  if (!poId) {
    throw new ApiError(404, "PO ID not found")
  }

  const PO= await PurchaseOrder.findById(poId);
  if (!PO) {
    throw new ApiError(404, "no PO found with given ID")
  }

  if (PO.status !== PurchaseOrderStatus.DRAFT) {
    throw new ApiError(400, "Only draft POs can be submitted")
  }

  PO.status= PurchaseOrderStatus.SUBMITTED;
  await PO.save()

  return res.json(
    new ApiResponse(200, "Purchase order submitted for approval", PO)
  )

})

// get stats
export const getPurchaseOrderStats= AsyncHandler(async (req: Request, res: Response)=>{

  const stats= await PurchaseOrder.aggregate([
        {
            $group:{
                _id: null,

                totalPO:{
                    $sum:1
                },

                pendingPO:{
                    $sum:{
                        $cond:[
                            {$eq: ["$status", "PENDING"]},
                            1,
                            0
                        ]
                    }
                },
                cancelledPO:{
                    $sum:{
                        $cond:[
                            {$eq: ["$status", "CANCELLED"]},
                            1,
                            0
                        ]
                    }
                },
                receivedPO:{
                    $sum:{
                        $cond:[
                            {$eq: ["$status", "RECEIVED"]},
                            1,
                            0
                        ]
                    }
                },
            }
        }
    ])

    const result= stats[0] || {
        totalPO: 0,
        pendingPO: 0,
        cancelledPO: 0,
        receivedPO: 0
    }

    return res.json(
        new ApiResponse(200, "PO stats calculated", result)
    )
})