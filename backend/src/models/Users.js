class User {
    constructor(id, name = "Anon") {
        this.id = id;
        this.name = name;
    }

    setName(name) {
        this.name = name;
    }
}

module.exports = User;