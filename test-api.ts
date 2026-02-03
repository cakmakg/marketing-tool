import { CampaignData } from './types/campaign';

const testData: CampaignData = {
    campaignTitle: "Flash Sale",
    productName: "Nike Air Max",
    price: 2000,
    productDetails: "Comfortable running shoes, red and white",
    styleChoice: "Pop-Art",
    format: "Instagram Post"
};

async function testApi() {
    try {
        const response = await fetch('http://localhost:3001/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testData),
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`API Error: ${response.status} ${text}`);
        }

        const result = await response.json();
        console.log("API Response:", result);

        if (result.generatedContent) {
            console.log("SUCCESS: Content generated and saved.");
        } else {
            console.log("FAILURE: No content generated.");
        }

    } catch (error) {
        console.error("Test Failed:", error);
    }
}

testApi();
