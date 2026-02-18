"use strict"

const events = {
    CLIENT: {
        SEND_MESSAGE: "chat:send",
        SET_NAME: "user:setName"
    },
    SERVER: {
        MESSAGE: "chat:message",
        USER_JOINED: "user:joined",
        USER_LEFT: "user:left"
    }
}

module.exports = events;