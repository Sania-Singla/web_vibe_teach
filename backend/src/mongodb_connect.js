import mongoose from "mongoose";


 async function connectMongoDB() {
    const connection = await mongoose.connect(process.env.DATABASE_URL);
    console.log("Connected to MongoDB");
}

export {connectMongoDB};