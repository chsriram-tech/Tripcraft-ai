import React from 'react';
import { Card } from '../ui/Card';

interface BudgetCardProps {
  tripData: any;
  onUpdate?: (updatedData: any) => void;
}

export const BudgetCard = ({ tripData, onUpdate }: BudgetCardProps) => {
  if (!tripData?.budgetBreakdown) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Breakdown</h3>
        <p className="text-gray-600 text-center">No budget data available</p>
      </Card>
    );
  }

  const { totalEstimated, breakdown } = tripData.budgetBreakdown;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Breakdown</h3>
      <div className="space-y-4">
        {/* Total Budget */}
        <div className="border-b pb-3 mb-4">
          <div className="flex justify-between text-lg font-medium">
            <span>Total Estimated Budget:</span>
            <span>${totalEstimated || 0}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Per Day:</span>
            <span>${totalEstimated ? (totalEstimated / tripData.tripSummary?.days || 1).toFixed(2) : '0.00'}</span>
          </div>
        </div>

        {/* Budget Breakdown */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <span>Accommodation:</span>
            <span>${breakdown?.accommodation || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Food & Dining:</span>
            <span>${breakdown?.food || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Transportation:</span>
            <span>${breakdown?.transportation || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Activities & Entertainment:</span>
            <span>${breakdown?.activities || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Shopping:</span>
            <span>${breakdown?.shopping || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Emergency Fund:</span>
            <span>${breakdown?.emergency || 0}</span>
          </div>
        </div>

        {/* Optional: Simple visual representation */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            Budget allocation percentages:
          </p>
          <div className="space-y-1">
            {Object.keys(breakdown || {}).map((category: string, index: number) => {
              const amount = (breakdown as any)[category] || 0;
              const percentage = totalEstimated > 0 ? (amount / totalEstimated) * 100 : 0;
              return (
                <div key={index} className="flex justify-between text-xs">
                  <span className="w-[40%]">{formatCategoryName(category)}:</span>
                  <span className="w-[20%] text-right">{percentage.toFixed(0)}%</span>
                  <div className="w-[40%] bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-blue-600 h-1.5 rounded-full"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
};

const formatCategoryName = (category: string) => {
  return category
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .replace(/^./, (str) => str.toUpperCase());
};