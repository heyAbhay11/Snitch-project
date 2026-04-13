import { Router } from "express"
import { register } from "../controllers/auth.controller.js"
import { userRegisterValidation, validationRequest } from "../validation/authValidator.js"
const router = Router()



router.post("/register", userRegisterValidation, validationRequest, register)


export default router 