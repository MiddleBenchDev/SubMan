import mongoose from "mongoose";
import { DB_URI, ENV } from "../config/env.js";

if (!DB_URI) {
    throw new Error(`Unable to find DB for the ${ENV} environment!`)
}

const connectToDatabase = async () => {
try {
    await mongoose.connect(DB_URI)
    console.log("Database connected successfully!")
} catch (err) {
    console.log("Error connecting to the database:", err)
    process.exit(1)
}
}

export default connectToDatabase