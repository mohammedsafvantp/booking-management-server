const mongoose=require('mongoose')


const userSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true

    },
    stype:{
        type:String,
        required:true
    },
    status:{
        type:String,
       
    },
   


})
const book=mongoose.model("book",userSchema)
module.exports=book