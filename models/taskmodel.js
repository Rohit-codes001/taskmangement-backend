import monggose from 'mongoose'

let taskSchema = new monggose.Schema({
    userId:{type:String , required : true} ,
    title:{type:String , required:true},
    discription:{type:String , required:true},
    status:{type:String , required:true , default:"pending"},
    date:{type:Date , default:Date.now }
})

let taskmodel = monggose.model.usertask || monggose.model("usertask",taskSchema)
export default taskmodel