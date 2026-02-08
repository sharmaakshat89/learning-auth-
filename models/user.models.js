const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    name:String,
    password:String,
    email:{
        type:String,
        unique:[true,"user exists with this email"]
    },
//to pass additional attributes to 
// something in the schema 
// {}-->open its value like an obj and pass
//everything as key-value pairs inside
//here to check unique email is added
})

const userModel= mongoose.model('users', userSchema)
//model performs operations on our collections


module.exports=userModel