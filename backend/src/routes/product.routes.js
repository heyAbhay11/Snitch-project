import { Router } from 'express'
import { CreateProduct } from '../controllers/product.controller.js'
import { authenticateSeller } from '../middelware/auth.middelware.js'
import { createProductValidation, validationRequest } from "../validation/product.validation.js"
import multer from 'multer'

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024  //5 MB
    }
})

const router = Router()


router.post("/", authenticateSeller, createProductValidation, upload.array('images', 7), CreateProduct)






export default router