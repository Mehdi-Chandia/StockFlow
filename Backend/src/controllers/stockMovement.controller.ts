import type { Request, Response } from "express";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import StockMovement from "../models/stockMovement.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  StockMovementReason,
  StockMovementType,
} from "../enums/stockMov.enums.js";
import mongoose, { type PipelineStage } from "mongoose";
import { pagination } from "../utils/pagination.js";

// get all movements handler
export const getAllMovements = AsyncHandler(
  async (req: Request, res: Response) => {
    const { search, warehouseId, performedBy, type, reason, date_range } = req.query;
    const { page, limit, skip } = pagination({
      Page: req.query.page?.toString(),
      Limit: req.query.limit?.toString(),
    });

    if (
      type &&
      !Object.values(StockMovementType).includes(type as StockMovementType)
    ) {
      throw new ApiError(400, "invalid type");
    }

    if (
      reason &&
      !Object.values(StockMovementReason).includes(
        reason as StockMovementReason,
      )
    ) {
      throw new ApiError(400, "invalid reason");
    }

    if (
      (warehouseId && !mongoose.isValidObjectId(warehouseId)) ||
      (performedBy && !mongoose.isValidObjectId(performedBy))
    ) {
      throw new ApiError(400, "Invalid ID");
    }

    const filter: Record<string, unknown> = {};

    if (warehouseId) {
    filter.warehouseId = new mongoose.Types.ObjectId(warehouseId.toString());
}

if (performedBy) {
    filter.performedBy = new mongoose.Types.ObjectId(performedBy.toString());
}
    if (type) {
      filter.type = type;
    }
    if (reason) {
      filter.reason = reason;
    }
    if (date_range) {
      filter.createdAt = date_range;
    }

    const pipeline: PipelineStage[] = [
      {
        $match: filter,
      },
      {
        $lookup: {
          from: "products",
          localField: "productId",
          foreignField: "_id",
          as: "productDetails",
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
          from: "users",
          localField: "performedBy",
          foreignField: "_id",
          as: "userDetails",
        },
      },
      {
        $unwind: {
          path: "$productDetails",
          preserveNullAndEmptyArrays: true,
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
          path: "$userDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
    ];

    if (search) {
      const searchTerm = search
        .toString()
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      pipeline.push({
        $match: {
          $or: [
            { "productDetails.name": { $regex: searchTerm, $options: "i" } },
            { "productDetails.sku": { $regex: searchTerm, $options: "i" } },
          ],
        },
      });
    }

    pipeline.push(
      {
        $sort: { createdAt: -1 },
      },
      {
        $facet: {
          data: [{ $skip: skip }, { $limit: limit }],
          totalCount: [{ $count: "total" }],
        },
      },
    );

    const result = await StockMovement.aggregate(pipeline);
    const movements = result[0]?.data || [];
    const totalRecords = result[0]?.totalCount[0]?.total || 0;
    const totalPages = Math.ceil(totalRecords / limit);

    const data = {
      movements,
      pagination: {
        totalRecords,
        totalPages,
        page,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          movements.legth > 0
            ? "stock movements found!"
            : "stock movements not found",
          data,
        ),
      );
  },
);

// get movement by id
export const getMovement = AsyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(400, "stock movement id not found");
  }

  const movement = await StockMovement.findById(id)
    .populate("productId", "name sku category brand purchasePrice sellPrice")
    .populate("warehouseId", "name code")
    .populate("performedBy", "firstName lastName empID email")

  if (!movement) {
    throw new ApiError(404, "stock movement not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, "stock movement found", movement));
});

// get the movement history of product
export const getProductMovement = AsyncHandler(
  async (req: Request, res: Response) => {
    const { productId } = req.params;

    if (!productId) {
      throw new ApiError(400, "product id not provided");
    }

    const productsMovement = await StockMovement.find({ productId: productId });

    if (productsMovement.length === 0) {
      throw new ApiError(404, "No stock movement found for this product");
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          "stock movements found for this product!",
          productsMovement,
        ),
      );
  },
);

// get the movement history of warehouse
export const getWareHouseMovement = AsyncHandler(
  async (req: Request, res: Response) => {
    const { warehouseId } = req.params;

    if (!warehouseId) {
      throw new ApiError(400, "product id not provided");
    }

    const warehouseMovement = await StockMovement.find({
      warehouseId: warehouseId,
    });

    if (warehouseMovement.length === 0) {
      throw new ApiError(404, "No stock movement found for this warehouse");
    }

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          "stock movements found for this warehouse!",
          warehouseMovement,
        ),
      );
  },
);
