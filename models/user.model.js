import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Username is missing"],
        trim: true,
        minLength: 2,
        maxLength: 50
    },
    email: {
        type: String,
        required: [true, "Email is missing"],
        unique: true,
        trim: true,
        lowercase: true,
        minLength: 5,
        maxLength: 255,
        match: [/\S+@\S+\.\S+/, "Invalid email"]
    },
    password: {
        type: String,
        required: [true, "Password is missing"],
        minLength: 6,
        maxLength: 255
    }
}, {timestamps: true})

const User = mongoose.model("User",userSchema)

export default User