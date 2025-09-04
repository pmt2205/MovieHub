import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on('connected', ()=>console.log("ád"));
    await mongoose.connect("mongodb://localhost:27017/WD18330");
};

export default connectDB;

