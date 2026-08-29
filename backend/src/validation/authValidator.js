import { body, validationResult } from "express-validator"


export function validationRequest(req, res, next) {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }
    next()
}


export const userRegisterValidation = [

    body("email")
        .notEmpty()
        .isEmail()
        .trim()
        .withMessage("Invalid email format"),

    body("countryCode")
        .notEmpty().withMessage("country code is required")
        .bail()
        .toUpperCase()
        .isISO31661Alpha2()
        .withMessage("Invalid country code"),


    body("contact")
        .notEmpty().withMessage("contact is required")
        .matches(/^\d{10}$/).withMessage("contact must be a 10-digit number"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),

    body("fullname")
        .notEmpty().withMessage("full name is required")
        .trim()
        .isLength({ min: 3 }).withMessage("full name must be at least 3 characters long"),

    body("isSeller")
        .isBoolean().withMessage("isSeller must be a boolean value")
]


export const loginRegisterValidation = [
    body("email")
        .notEmpty()
        .isEmail()
        .trim()
        .withMessage("Invalid email format"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")

]




