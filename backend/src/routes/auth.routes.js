import { Router } from "express"
import { googleCallback, login, register } from "../controllers/auth.controller.js"
import { userRegisterValidation, loginRegisterValidation, validationRequest } from "../validation/authValidator.js"
import { config } from '../config/config.js'
import passport from "passport"
const router = Router()



router.post("/register", userRegisterValidation, validationRequest, register)

router.post("/login", loginRegisterValidation, validationRequest, login)


// api/auth/google
router.get(
    '/google', passport.authenticate('google', {
        scope: ['profile', 'email']
    }));


// /api/auth/google/callback    
router.get(
    '/google/callback', passport.authenticate('google', {
        session: false,
        failureFlash: config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"
    }),
    googleCallback);


export default router 