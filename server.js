const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

console.log("HF Key Loaded:", !!process.env.HF_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/generate", async (req, res) => {
    const { prompt, model } = req.body;

    try {
        const response = await fetch(
            `https://api-inference.huggingface.co/models/${model}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${process.env.HF_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: prompt
                })
            }
        );

        if (!response.ok) {
            return res.status(500).json({
                error: "Failed to generate image"
            });
        }

        const imageBuffer = await response.arrayBuffer();

        res.set("Content-Type", "image/png");
        res.send(Buffer.from(imageBuffer));
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Server Error"
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});