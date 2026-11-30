const express = require("express")
const router = express.Router()
const emp = require("../../db/empModel.js")

router.get("/",async(req,res)=>{
    try{
        const allEmpData=await emp.find();
        if(allEmpData.length === 0){
            return res.status(404).json({message:"Record not found"})
        }
        res.status(200).json(allEmpData);
    }catch(error){
        console.log(error);
    }
})

module.exports = router