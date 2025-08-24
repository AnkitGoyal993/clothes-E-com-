import mongoose from "mongoose";

const connectDB = async()=>{

  
    await mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log('MongoDB is connected')
    })
    .catch((e)=>{
        console.log('MongoDB is not connected',e)
    })

}

export default connectDB;