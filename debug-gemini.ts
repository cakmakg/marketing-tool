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

// Models from the ListModels response
const modelsToTest = [
    'gemini-2.5-flash-preview-05-20',
    'gemini-2.0-flash',
    'gemini-1.5-pro',
    'gemini-pro'
];

async function testGemini() {
    const key = process.env.GEMINI_API_KEY;
    console.log("Key available:", key ? "Yes" : "No");

    if (!key) {
        console.error("No key found.");
        return;
    }

    for (const modelName of modelsToTest) {
        console.log(`\n--- Testing model: ${modelName} ---`);
        try {
            const genAI = new GoogleGenerativeAI(key);
            const model = genAI.getGenerativeModel({ model: modelName });
            console.log("Sending request...");
            const result = await model.generateContent("Hello!");
            const response = await result.response;
            console.log("SUCCESS! Response:", response.text().substring(0, 100));

            // Write success info and exit
            fs.writeFileSync('debug_success.json', JSON.stringify({
                model: modelName,
                success: true
            }, null, 2));
            return; // Exit on first success
        } catch (error: any) {
            console.error(`FAILED: ${error.message?.substring(0, 80) || 'Unknown error'}`);
        }
    }

    console.log("\nAll models failed.");
}

testGemini();
