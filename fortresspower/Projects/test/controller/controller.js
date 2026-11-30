const { getUsers } = require("../service/service.js");
const http = require("http");

const server = http.createServer(async (request, response) => {
  if (request.url === "/") {
    try {
      const users = await getUsers();
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify(users));
    } catch (error) {
      response.writeHead(500, { "Content-Type": "text/plain" });
      response.end("服务器错误");
    }
  } else {
    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("页面未找到");
  }
});

server.listen(8000, () => {
  console.log("服务器运行在 http://127.0.0.1:8000/");
});