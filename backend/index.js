const express = require("express");
const http = require("http");
const SockerServer = require("./src/socket/SocketServer");
const cors = require("cors");

const app = express();
app.use(cors());
const server = http.createServer(app);


const socketServer =  new SockerServer(server);
socketServer.start();

server.listen(3010, () => {
    console.log("Running on http://localhost:3010");
})