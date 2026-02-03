import { prisma } from '@/lib/db';
import DashboardClient from './DashboardClient';

export default async function DashboardPage() {
    const campaigns = await prisma.campaign.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return <DashboardClient campaigns={JSON.parse(JSON.stringify(campaigns))} />;
}
