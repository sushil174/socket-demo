const EVENTS = require("../constants/events");

class ChatController {
    constructor(io, chatServices) {
        this.io = io;
        this.chatServices = chatServices;
    }

    handleConnection(socket) {
        const user = this.chatServices.addUser(socket.id);

        this.io.emit(EVENTS.SERVER.USER_JOINED, {
            id: user.id,
            name: user.name
        });

        socket.on(EVENTS.CLIENT.SET_NAME, (name) => {
            this.chatServices.setUserName(socket.id, name);
        })

        socket.on(EVENTS.CLIENT.SEND_MESSAGE, (message) => {
            const user = this.chatServices.getUser(socket.id);
            if(!user) return;

            this.io.emit(EVENTS.SERVER.MESSAGE, {
                user: user.name,
                text: message
            });
        });

        socket.on("disconnect", () => {
            const removedUser = this.chatServices.removeUser(socket.id);
            if(removedUser) {
                this.io.emit(EVENTS.SERVER.USER_LEFT, {
                    id: removedUser.id
                });
            }
        });
    }
}

module.exports = ChatController;