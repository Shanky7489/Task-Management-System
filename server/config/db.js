import mongoose from "mongoose";

// const MONGODB_URL = `mongodb://localhost:27017/sky`;

// if (!MONGODB_URL) {
//   throw new Error("Please provide mongodb_url");
// }

console.log("hello", process.env.MONGODB_URL);

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`db connection successfully`);
  } catch (error) {
    console.log(`db connection faild${error}`);
  }
};

export default connectDB;
