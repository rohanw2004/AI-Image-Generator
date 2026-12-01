const promptInput = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");
const modelSelect = document.getElementById("modelSelect");
const outputImage = document.getElementById("outputImage");
const loading = document.getElementById("loading");
const suggestButtons = document.querySelectorAll(".suggest-btn");

// Add your Hugging Face API Token here
const API_TOKEN = "YOUR_HUGGINGFACE_API_TOKEN";

// Suggestion buttons
suggestButtons.forEach(button => {
    button.addEventListener("click", () => {
        promptInput.value = button.textContent.trim();
    });
});

// Generate image
generateBtn.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();

    if (!prompt) {
        alert("Please enter a prompt!");
        return;
    }

    const model = modelSelect.value;

    loading.style.display = "block";
    outputImage.style.display = "none";
    console.log("Prompt:", prompt);
    console.log("Model:", model);

    try {
        const response = await fetch(
            `https://api-inference.huggingface.co/models/${model}`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${API_TOKEN}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: prompt
                })
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.log("HF Error:", errorText);

            return res.status(response.status).json({
                error: errorText
           });
       }

        const imageBlob = await response.blob();
        const imageUrl = URL.createObjectURL(imageBlob);

        outputImage.src = imageUrl;
        outputImage.style.display = "block";
    } catch (error) {
        alert("Error: " + error.message);
        console.error(error);
    } finally {
        loading.style.display = "none";
    }
});