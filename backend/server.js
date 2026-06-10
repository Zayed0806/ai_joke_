require("dotenv").config();
require("./db");

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const Joke = require("./schema");

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"
});

app.post("/joke", async (req, res) => {

    const topic = req.body.topic;

    try {

        const response = await client.chat.completions.create({
            model: "deepseek/deepseek-chat",

            messages: [
                {
                    role: "user",
                    content: `Tell me a funny joke about ${topic}. Keep the joke related to engineering.`
                }
            ]
        });

        const joke = response.choices[0].message.content;

        await Joke.create({
            topic,
            joke
        });

        res.json({
            success: true,
            joke
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
});

app.get("/history", async (req, res) => {

    try {

        const jokes = await Joke.find()
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            jokes
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Failed to fetch history"
        });
    }
});

app.listen(8000, () => {
    console.log("Server running on port 8000");
});