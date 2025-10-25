
const book=require('../model/userModel')

exports.addcustomercontroller=async(req,res)=>{
    const{name,email,stype,status}=req.body
    res.status(200).json("request recieved")
    try{
        const existinguser=await users.findOne({name})
        if(existinguser){
            res.status(406).json("student already exist")
        }
        else{
            const studentdetails=new users({name,email,stype,status})
           await studentdetails.save()
           res.status(200).json(studentdetails)

        }

    }
    catch(err){
        res.status(401).json(err)


    }


}

exports.getstudentdetails=async(req,res)=>{
    try{
        const allstudent=await users.find()
        res.status(200).json(allstudent)

    }
     catch(err){
        res.status(401).json(err)


    }
    

}