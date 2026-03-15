import mongoose from 'mongoose'

let userSchema = new mongoose.Schema({
    name:{type:String , required:true},
    email:{type:String , required:true},
    password:{type:String , required:true},
    repassword:{type:String }
})

let usermodel=  mongoose.model.users || mongoose.model("taskusers" , userSchema)

export default usermodel