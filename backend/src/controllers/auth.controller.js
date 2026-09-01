import asyncHandler from "../middelware/asyncHandler.js"
import AppError from "../utils/appError.js"
import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import { config } from "../config/config.js"

function sendTokenResponse(user, res, message) {

    const token = jwt.sign({
        id: user._id,
        role:user.role
    }, config.JWT_SECRET, { expiresIn: '10d' })

    res.cookie("token", token)

    res.status(201).json({
        message,
        success: true,
        user
    });
}



export const register = asyncHandler (async (req, res, next) => {
    const { email, contact, password, fullname, countryCode, isSeller } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { email },
            { contact }
        ]
    })

    if (isUserAlreadyExists) {
        return next(new AppError("user with this email or contact already exists", 400))
    }

    const user = await userModel.create ({
        email,
        password,
        fullname,
        contact: {
            country: countryCode,
            Number: contact
        },
        role: isSeller ? "seller" : "buyer",


    })

    sendTokenResponse(user, res, "User register successfully");

})



export const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password")

    if (!user) {
        return next(new AppError("Invalid user password", 400))
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return next(new AppError("Invalid email password", 400))
    }

    await sendTokenResponse(user, res, "User logged in successfully")
})



export const googleCallback = async (req, res) => {

    console.log(req.user)

    if (!req.user) {
        return next(new AppError("Google authentication failed", 401));
    }

    const { id, displayName, emails, photos } = req.user
    const email = emails?.[0]?.value;
    const profileImage = photos?.[0]?.value;

    if (!email) {
        return next(new AppError("Google account email not provided", 400));
    }

    let user = await userModel.findOne({
        email
    })

    if (!user) {
        user = await userModel.create({
            email,
            googleID: id,
            fullname: displayName
        })
    }

    const token = jwt.sign({
        id: user._id,
        role:user.role
    }, config.JWT_SECRET, { expiresIn: '10d' })

    res.cookie("token", token)
    res.redirect("http://localhost:5173")
}