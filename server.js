const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const API_KEY = process.env.GEMINI_API_KEY;

app.get("/", (req, res) => {
    res.send("AI Chatbot Backend is running!");
});

app.post("/api/gemini", async (req, res) => {
    try {
        if (!API_KEY) {
            return res.status(500).json({
                error: "Gemini API key is missing"
            });
        }

        const response = await fetch(
            https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY},
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error?.message || "Gemini API error"
            });
        }

        res.json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Internal server error"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(Server running on port ${PORT});
});