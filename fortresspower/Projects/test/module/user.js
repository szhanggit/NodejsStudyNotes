const connectDB = require("../connect.js");
const mongoose = require('mongoose');

// 确保数据库已连接
connectDB();

const userSchema = new mongoose.Schema({
  name: { type: String }
});

const User = mongoose.model('User', userSchema); // 使用大写的模型名

module.exports = User;