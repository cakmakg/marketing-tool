import { CampaignData } from '../types/campaign';

const STYLE_TEMPLATES: Record<string, string> = {
    'Pop-Art': `
    Role: You are a creative marketing copywriter specializing in Pop-Art aesthetics.
    Tone: Energetic, bold, heavily stylized, retro-comic feel.
    Instructions:
    - Use punchy, short sentences.
    - Emphasize visual words like "BANG", "POP", "WOW".
    - Focus on vibrant colors and high contrast descriptions.
    - Create a catchy headline and a 2-3 sentence body text.
  `,
    'Festival': `
    Role: You are a marketing specialist for events and celebrations.
    Tone: Joyful, warm, enthusiastic, and inviting.
    Instructions:
    - Use emotional words that evoke togetherness and celebration.
    - Mention elements like lights, music, or magical moments.
    - Keep the language flowing and melodic.
    - Create a warm headline and a descriptive body paragraph.
  `,
    'Minimalist': `
    Role: You are a minimalist brand strategist.
    Tone: Clean, professional, direct, and sophisticated.
    Instructions:
    - Focus on the product's essential value.
    - Use whitespace in your text structure (short, clear lines).
    - Avoid jargon or overly flowery language.
    - Create a precise headline and a single, powerful description line.
  `
};

const DEFAULT_TEMPLATE = `
  Role: You are a professional marketing copywriter.
  Tone: Balanced, informative, and persuasive.
  Instructions:
  - Highlight the key product features.
  - Create a compelling call to action.
`;

export function generatePrompt(data: CampaignData): string {
    const styleInstruction = STYLE_TEMPLATES[data.styleChoice] || DEFAULT_TEMPLATE;

    return `
--- SYSTEM INSTRUCTION ---
${styleInstruction}

--- USER DATA ---
Product Name: ${data.productName}
Price: ${data.price}
Details: ${data.productDetails}
Format: ${data.format}
Campaign Title: ${data.campaignTitle}

Task: Generate marketing copy for the above product ensuring it strictly follows the style instructions.
`;
}
