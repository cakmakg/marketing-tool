import { GoogleGenerativeAI } from '@google/generative-ai';
import * as fs from 'fs';
import * as path from 'path';

// Manual env parsing
function loadEnv() {
    const envPath = path.resolve(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf-8');
        const lines = content.split('\n');
        for (const line of lines) {
            const match = line.match(/^([^#=]+)=(.*)$/);
            if (match) {
                process.env[match[1].trim()] = match[2].trim();
            }
        }
    }
}

loadEnv();

async function testGeminiDirect() {
    const key = process.env.GEMINI_API_KEY;
    console.log("Key available:", key ? "Yes" : "No");

    if (!key) {
        console.error("No key found.");
        return;
    }

    const prompt = `
--- SYSTEM INSTRUCTION ---
Role: You are a creative marketing copywriter specializing in Pop-Art aesthetics.
Tone: Energetic, bold, heavily stylized, retro-comic feel.
Instructions:
- Use punchy, short sentences.
- Create a catchy headline and a 2-3 sentence body text.

--- USER DATA ---
Product Name: Nike Air Max
Price: 3500 TL
Details: Kirmizi renkli, spor ayakkabi
Format: Instagram Post
Campaign Title: Test Kampanyasi

Task: Generate marketing copy for the above product.
`;

    console.log("\n--- Testing gemini-2.0-flash ---");
    try {
        const genAI = new GoogleGenerativeAI(key);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        console.log("Sending request...");
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log("\n=== GEMINI RESPONSE ===\n");
        console.log(text);

        fs.writeFileSync('gemini_response.txt', text, 'utf-8');
        console.log("\nResponse saved to gemini_response.txt");
    } catch (error: any) {
        console.error("Error:", error.message);
        console.error("Status:", error.status);

        if (error.status === 429) {
            console.log("\nRate limited. Waiting 15 seconds and retrying...");
            await new Promise(r => setTimeout(r, 15000));

            try {
                const genAI = new GoogleGenerativeAI(key);
                const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
                const result = await model.generateContent(prompt);
                const response = await result.response;
                const text = response.text();
                console.log("\n=== GEMINI RESPONSE (Retry) ===\n");
                console.log(text);
                fs.writeFileSync('gemini_response.txt', text, 'utf-8');
            } catch (retryError: any) {
                console.error("Retry also failed:", retryError.message);
            }
        }
    }
}

testGeminiDirect();
