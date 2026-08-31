const mongoose = require("mongoose");
// const URI = "mongodb://127.0.0.1:27017";
// mongoose.connect(URI);
// mongodb://127.0.0.1:27017/auth-db
// "mongodb+srv://new_user:BQLjBxTm4hsIi98W@cluster0.7iwtwus.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// const URI = process.env.MONGODB_URI;
const URI =
  "mongodb+srv://new_user:BQLjBxTm4hsIi98W@cluster0.7iwtwus.mongodb.net/auth-db?retryWrites=true&w=majority&appName=Cluster0";
const connectDb = async () => {
  try {
    await mongoose.connect(URI);
    console.log("connection successfull to db");
  } catch (error) {
    console.log("database connection failed", error);
    process.exit(0);
  }
};

module.exports = connectDb;
