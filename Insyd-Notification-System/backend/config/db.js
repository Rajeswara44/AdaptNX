const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:5000/insyd-notifications";

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    console.log("\n💡 To fix this:");
    console.log("1. Install MongoDB locally or use MongoDB Atlas");
    console.log("2. Make sure MongoDB is running on port 27017");
    console.log(
      "3. Or set MONGODB_URI environment variable to your MongoDB connection string"
    );
    console.log(
      "4. For testing, you can use a cloud MongoDB instance from MongoDB Atlas"
    );

    // Don't exit the process for POC - allow the server to start without DB
    console.log(
      "\n⚠️  Server will start without database connection for demonstration"
    );
    return null;
  }
};

module.exports = connectDB;
