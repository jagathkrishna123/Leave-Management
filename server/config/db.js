// import mongoose from "mongoose";

// const connectDB = async () => {
//     try {
//         mongoose.connection.on('connected', ()=> console.log("Database connected"))
//         await mongoose.connect(process.env.MONGODB_URI)
        
//     } catch (error) {
//         console.error("Database connecetion failed :", error.message);
        
//     }
// }

// export default connectDB

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    console.log("MongoDB Connected")
  } catch (error) {
    console.log(error)
  }
}

export default connectDB