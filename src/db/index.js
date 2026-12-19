import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

// Connects to MongoDB Atlas and returns the Mongoose connection promise
// so callers (like src/index.js) can chain .then() / .catch() around server startup.
const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`
        );
        console.log(
            `\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
        );
        return connectionInstance;
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1);
    }
};

export default connectDB;