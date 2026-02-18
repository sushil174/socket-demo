const socket = io("http://localhost:3010");

function setName() {
    const name = document.getElementById("nameInput").value;
    socket.emit("user:setName", name);
}

function sendMessage() {
    const text = document.getElementById("msgInput").value;
    socket.emit("chat:send", text);
}

socket.on("chat:message", (data) => {
    const li = document.createElement("li");
    li.innerText = data.user + ": " + data.text;
    document.getElementById("messages").appendChild(li);
});
