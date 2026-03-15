import mongoose from "mongoose";



async function connectdb() {
    try{
        
    mongoose.connection.on("connected", () => {
      console.log(" Database connected successfully");
    });
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)
    } catch(err){
        console.log(err.message)
    }
} 

export default connectdb