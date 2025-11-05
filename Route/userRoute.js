const express = require('express');
const userRoute = express.Router();
const userModel = require('../Model/userModel');


userRoute.get('/user', async (req,res)=>{
    const user = await userModel.find();
    return res.send(user);
})

userRoute.post('/user', async(req,res)=>{
    console.log(req);
    try {
        const body = req.body;
        const result = await userModel.create(body);
        return res.send({msg:"Registration Success"});
    } catch (error) {
        return res.send({msg:"error"});
    }
})

module.exports = userRoute;