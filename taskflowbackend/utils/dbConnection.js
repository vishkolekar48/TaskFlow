import mongoose from "mongoose";

export const dbConnection = async () =>{
    try{
        mongoose.connect(process.env.MONGO_URI)
            console.log("Database connected successfully");
    }
    catch(error){
        console.log("database connection error", error);
        process.exit(1);
    }
}