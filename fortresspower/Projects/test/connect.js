const config = require("./config.js");
const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(config.url, config.options);
    console.log("MongoDB数据库连接成功");
    return mongoose;
  } catch (error) {
    console.error("MongoDB数据库连接失败", error);
    process.exit(1);
  }
}

module.exports = connectDB;