import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PrismaClient } from '@prisma/client';
import { generatePrompt } from '@/lib/prompt-engine';
import { CampaignData } from '@/types/campaign';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const data: CampaignData = await req.json();

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = generatePrompt(data);

        const result = await model.generateContent(prompt);
        const generatedText = result.response.text();

        const styleMap: Record<string, string> = {
            'Pop-Art': 'POP_ART',
            'Festival': 'FESTIVAL_DAY', // Defaulting Festival to Day for now
            'Minimalist': 'POP_ART', // Fallback as Minimalist isn't in enum yet
        };

        const dbStyle = styleMap[data.styleChoice] || 'POP_ART';

        const campaign = await prisma.campaign.create({
            data: {
                title: data.campaignTitle,
                productName: data.productName,
                price: data.price,
                style: dbStyle as any, // Cast to avoid type issues if generated client types aren't perfectly synced yet
                format: 'SQUARE',
                generatedContent: generatedText,
                metadata: {
                    originalPrompt: prompt,
                    styleChoice: data.styleChoice
                }
            },
        });

        return NextResponse.json(campaign);
    } catch (error: any) {
        console.error('SERVER ERROR:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
