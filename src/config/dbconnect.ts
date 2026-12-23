import mongoose from "mongoose"
import {config} from "./config.ts"

const connectDB = async()=>{
    try{
       await mongoose.connect(config.dbURL as string)

       mongoose.connection.on('connected',()=>{
            console.log("DB connection succesfull")
       })

       mongoose.connection.on('error',()=>{
        console.log("connection getting failed")
       })

    }catch(err){
        console.log("DB connection failed ",err)
        process.exit(1)
    }
}

export default connectDB