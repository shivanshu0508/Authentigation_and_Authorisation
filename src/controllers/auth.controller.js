const userModel=require("../model/user.model")
const jwt =require('jsonwebtoken')

async function registerUser(req,res){
    const {username, email, password}= req.body;

    const isUserAlreadyExists=await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message:"User already exists"
        })
    }

    const user=await userModel.create({
        username,email,password
    })

    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    })

    res.status(201).json({
        message:"User register successfully",
        user,
        token
    })



}

module.exports={registerUser}