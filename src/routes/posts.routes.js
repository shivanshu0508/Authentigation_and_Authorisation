const express = require('express');
const jwt =require('jsonwebtoken')

const userModel=require("../model/user.model")
const router = express.Router();



router.post("/create",async (req,res)=>{

    const token =req.cookies.token;

    if (!token) {
    return res.status(401).json({
        message: "Unauthorized"
    });
}

try {
    jwt.verify(token, process.env.JWT_SECRET);

    const user =await userModel.findOne({
        _id:decoded._id
    })
    console.log(user)
} catch (err) {
    return res.status(401).json({
        message: "Token is invalid"
    });
}

   
 res.send("Post created successfully")
    
})

module.exports= router;
