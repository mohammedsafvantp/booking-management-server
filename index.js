require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./Router/router')
require('./Db/dbConnection')

const backend=express()
backend.use(cors())
backend.use(express.json())
backend.use(router)

PORT=process.env.PORT||3000

backend.listen(PORT,()=>{
    console.log(`backend running at port=${PORT}`);
    
})

backend.get('/',(req,res)=>{
    res.status(200).send("server running at port 3000")
})