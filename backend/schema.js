const mongoose = require("./db");

const JokeSchema = new mongoose.Schema({
    topic: {
        type: String,
        required: true
    },

    joke: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Joke", JokeSchema);