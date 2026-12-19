const mongoose = require("mongoose");
const connectDb = async() =>{
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("MongoDB Connected Successfully")
  }
  catch(error){
    console.log("MongoDb Connection failed:",error.message);
    process.exit(1);
  }
}

module.exports = connectDb;