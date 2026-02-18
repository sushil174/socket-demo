const { Server } = require("socket.id");
const ChatService = require("../services/chatServices");
const ChatController = require("./ChatController");

class SocketServer {
    constructor(httpServer) {
        this.io = new Server(httpServer);
        this.chatService = new ChatService();
        this.chatController = new ChatController(this.io, this.chatService);
    }

    start() {
        this.io.on("connection", (socket) => {
            this.chatController.handleConnection(socket);
        });
    }
}

module.exports = SocketServer