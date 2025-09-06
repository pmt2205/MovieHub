import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    phone: {type: String, required: false, unique: true},
    avatar: {type: String},
    role: {
        type: String,
        enum: ['customer', 'staff', 'admin'],
        default: 'customer',
    },
}, { timestamps: true })

export default mongoose.model('User', userSchema);
