import { generatePrompt } from './prompt-engine';
import { CampaignData } from '../types/campaign';

const testData: CampaignData = {
    campaignTitle: "Summer Sale",
    productName: "Super Sunglasses",
    price: 50,
    productDetails: "UV protection, stylish black frame",
    styleChoice: "Pop-Art",
    format: "Instagram Post"
};

console.log(generatePrompt(testData));
