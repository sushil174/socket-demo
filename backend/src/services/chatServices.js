const User = require("../models/Users")

class ChatService {

    constructor() {
        this.users = new Map();
    }

    addUser(socketId) {
        const user = new User(socketId);
        this.users.set(socketId, user);
        return user;
    }

    removeUser(socketId) {
        const user = this.users.get(socketId);
        this.users.delete(socketId);
        return user;
    }

    setUserName(socketId, name) {
        const user = this.users.get(socketId);
        if(user) {
            user.setName(name);
        }
        return user;
    }

    getUser(socketId) {
        return this.users.get(socketId);
    }
}

module.exports = ChatService;