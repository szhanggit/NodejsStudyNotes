const userModel = require("../module/user.js");

async function getUsers() {
  try {
    // 可选：保存新用户
    // await new userModel({ name: "ming" }).save();
    
    // 查询所有用户
    const users = await userModel.find({});
    return users;
  } catch (error) {
    console.error("数据库操作出错:", error);
    throw error;
  }
}

module.exports = { getUsers };