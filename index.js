const express = require("express");
const http = require("http");
const SockerServer = require("./src/socket/SocketServer");

const app = express();
const server = http.createServer(app);

app.use(express.static("public"));

const socketServer =  new SockerServer(server);
socketServer.start();

server.listen(3010, () => {
    console.log("Running on http://localhost:3010");
})