'use client';

interface Campaign {
    id: string;
    title: string;
    productName: string;
    price: number;
    style: string;
    format: string;
    metadata: any;
    generatedContent: string | null;
    createdAt: Date;
}

interface CampaignCardProps {
    campaign: Campaign;
    featured?: boolean;
    onClick: () => void;
}

const styleColors: Record<string, string> = {
    'POP_ART': 'linear-gradient(135deg, #ff6b6b, #feca57)',
    'FESTIVAL_DAY': 'linear-gradient(135deg, #48dbfb, #ff9ff3)',
    'FESTIVAL_NIGHT': 'linear-gradient(135deg, #5f27cd, #341f97)',
};

const styleLabels: Record<string, string> = {
    'POP_ART': 'Pop-Art',
    'FESTIVAL_DAY': 'Festival (Gündüz)',
    'FESTIVAL_NIGHT': 'Festival (Gece)',
};

export default function CampaignCard({ campaign, featured = false, onClick }: CampaignCardProps) {
    const formattedDate = new Date(campaign.createdAt).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    return (
        <div
            className={`campaign-card ${featured ? 'featured' : ''}`}
            onClick={onClick}
            style={{ background: styleColors[campaign.style] || styleColors['POP_ART'] }}
        >
            <div className="card-overlay">
                <span className="card-style-badge">{styleLabels[campaign.style] || campaign.style}</span>
                <h3 className="card-title">{campaign.title}</h3>
                <p className="card-product">{campaign.productName}</p>
                <div className="card-footer">
                    <span className="card-price">{campaign.price.toLocaleString('tr-TR')} ₺</span>
                    <span className="card-date">{formattedDate}</span>
                </div>
            </div>
        </div>
    );
}
