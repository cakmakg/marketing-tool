'use client';

import { useState, useMemo } from 'react';
import CampaignCard from '@/components/CampaignCard';
import Modal from '@/components/Modal';

interface Campaign {
    id: string;
    title: string;
    productName: string;
    price: number;
    style: string;
    format: string;
    metadata: any;
    generatedContent: string | null;
    createdAt: string;
}

interface DashboardClientProps {
    campaigns: Campaign[];
}

export default function DashboardClient({ campaigns }: DashboardClientProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

    const filteredCampaigns = useMemo(() => {
        if (!searchQuery.trim()) return campaigns;
        return campaigns.filter(c =>
            c.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [campaigns, searchQuery]);

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Kampanya Paneli</h1>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Ürün adına göre ara..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                </div>
            </header>

            {filteredCampaigns.length === 0 ? (
                <div className="empty-state">
                    <p>Henüz kampanya bulunmuyor veya arama sonucu boş.</p>
                </div>
            ) : (
                <div className="bento-grid">
                    {filteredCampaigns.map((campaign, index) => (
                        <CampaignCard
                            key={campaign.id}
                            campaign={{ ...campaign, createdAt: new Date(campaign.createdAt) }}
                            featured={index === 0 || index === 3}
                            onClick={() => setSelectedCampaign(campaign)}
                        />
                    ))}
                </div>
            )}

            <Modal
                isOpen={!!selectedCampaign}
                onClose={() => setSelectedCampaign(null)}
                title={selectedCampaign?.title || ''}
            >
                {selectedCampaign && (
                    <div className="campaign-detail">
                        <div className="detail-section">
                            <h4>Ürün Bilgileri</h4>
                            <p><strong>Ürün:</strong> {selectedCampaign.productName}</p>
                            <p><strong>Fiyat:</strong> {selectedCampaign.price.toLocaleString('tr-TR')} ₺</p>
                            <p><strong>Stil:</strong> {selectedCampaign.style}</p>
                            <p><strong>Format:</strong> {selectedCampaign.format}</p>
                        </div>

                        {selectedCampaign.metadata?.originalPrompt && (
                            <div className="detail-section">
                                <h4>Üretilen Prompt</h4>
                                <pre className="prompt-display">{selectedCampaign.metadata.originalPrompt}</pre>
                            </div>
                        )}

                        {selectedCampaign.generatedContent && (
                            <div className="detail-section">
                                <h4>Gemini Yanıtı</h4>
                                <div className="generated-content">{selectedCampaign.generatedContent}</div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
