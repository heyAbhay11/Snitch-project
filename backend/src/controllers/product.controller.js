import productModel from "../models/product.model.js";
import { uploadFile } from '../services/storage.service.js'
import AppError from "../utils/appError.js";
import asyncHandler from "../middelware/asyncHandler.js";


export const CreateProduct = asyncHandler(async (req, res, next) => {

    const { title,
        description,
        priceAmount,
        priceCurrency } = req.body

    const seller = req.user

    if (!req.files || req.files.length === 0) {
        return next(new AppError("At least one image is required", 400))
    }

    const images = await Promise.all(req.files.map(async (file) => {
        return await uploadFile({
            buffer: file.buffer,
            fileName: file.originalname
        })
    }))

    const product = await productModel.create({
        title,
        description,
        price: {
            amount: priceAmount,
            currency: priceCurrency || "INR"
        },

        images,
        seller: seller._id
    })

    res.status(201).json({
        Message: 'Product created successfully',
        success: true,
        product
    })

})

export const getSellerProducts = asyncHandler(async(req,res,next)=>{
    const seller = req.user
    const products = await productModel.find({seller:seller._id})

    res.status(200).json({
        message:"Products fetched successfully",
        success: true,
        products
    })
})