import { Router } from "express"
import { login, register } from "../controllers/auth.controller.js"
import { userRegisterValidation, loginRegisterValidation, validationRequest } from "../validation/authValidator.js"
const router = Router()



router.post("/register", userRegisterValidation, validationRequest, register)

router.post("/login", loginRegisterValidation, validationRequest, login)

export default router 