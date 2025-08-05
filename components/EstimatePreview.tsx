import React from 'react';
import { DollarSign } from 'lucide-react';

interface EstimatePreviewProps {
  total: number;
}

export const EstimatePreview: React.FC<EstimatePreviewProps> = ({ total }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
      <div className="bg-green-600 rounded-full p-1">
        <DollarSign className="w-4 h-4 text-white" />
      </div>
      <div>
        <p className="text-xs text-green-700">Estimated Total</p>
        <p className="font-semibold text-green-800">{formatCurrency(total)}</p>
      </div>
    </div>
  );
};