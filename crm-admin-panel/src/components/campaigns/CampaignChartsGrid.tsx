// components/campaigns/CampaignChartsGrid.tsx
"use client";

import OverviewCardRe from "@/components/reports/OverviewCardRe";
import { campaignsSeries } from "@/data/campaigns-full-report";

export default function CampaignChartsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <OverviewCardRe
        title="موجودی"
        color="#8b5cf6"
        fill="rgba(139, 92, 246, 0.1)"
        data={campaignsSeries.inventory}
      />
      <OverviewCardRe
        title="مشتری"
        color="#ef4444"
        fill="rgba(239, 68, 68, 0.1)"
        data={campaignsSeries.customer}
      />
      <OverviewCardRe
        title="سود"
        color="#10b981"
        fill="rgba(16, 185, 129, 0.1)"
        data={campaignsSeries.profit}
      />
      <OverviewCardRe
        title="فروش"
        color="#3b82f6"
        fill="rgba(59, 130, 246, 0.1)"
        data={campaignsSeries.sales}
      />
    </div>
  );
}
