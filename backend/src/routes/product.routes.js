import { Router } from 'express'
import { CreateProduct,getSellerProducts } from '../controllers/product.controller.js'
import { authenticateSeller } from '../middelware/auth.middelware.js'
import { createProductValidation } from "../validation/product.validation.js"
import multer from 'multer'

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024  //5 MB
    }
})

const router = Router()


/**
 * @route POST /api/products
 * @desc Create a new product
 * @access Private (Seller only)
 */
router.post("/", authenticateSeller, createProductValidation, upload.array('images', 7), CreateProduct)


/**
 * @route GET /api/products/seller
 * @desc Get all products of the authenticated seller
 * @access Private (Seller only)
 */

router.get("/seller",authenticateSeller,getSellerProducts)




export default router