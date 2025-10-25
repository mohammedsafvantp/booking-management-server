const express=require('express')
const userController=require('../controller/userController')
const router=express.Router()

router.post('/customer',userController.addcustomercontroller)

router.get('/alldetails',userController.getcustomerdetails)

module.exports=router