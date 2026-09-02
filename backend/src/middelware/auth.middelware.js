import jwt, { decode } from "jsonwebtoken";
import { config } from "../config/config.js";
import AppError from "../utils/appError.js";
import asyncHandler from "./asyncHandler.js";
import userModel from "../models/user.model.js";
import productModel from "../models/product.model.js";

export const authenticateSeller = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return next(new AppError("Unauthorized", 401));
    }

    try {
        let decoded = jwt.verify(token, config.JWT_SECRET);
        
        const user = await userModel.findById(decoded.id)

        if (!user) {
            return next(new AppError("Unauthorized", 401));
        }

        if (user.role !== "seller") {
         return next(new AppError("Forbidden", 403));
        }

        req.user = user
        return next();

    }
    catch (error) {
        return next(new AppError("Invalid or expired token", 401));
    }

});


