import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Palette, Grid3X3, Square } from 'lucide-react';

interface FinishesStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const FinishesStep: React.FC<FinishesStepProps> = ({ data, updateData }) => {
  const updateFinish = (type: keyof typeof data.finishes, updates: any) => {
    const newFinishes = {
      ...data.finishes,
      [type]: {
        ...data.finishes[type],
        ...updates,
      },
    };
    updateData({ finishes: newFinishes });
  };

  const qualityOptions = [
    { value: 'high', label: 'High Quality', description: 'Premium materials' },
    { value: 'medium', label: 'Medium Quality', description: 'Good quality materials' },
    { value: 'low', label: 'Commercial Quality', description: 'Commercial-grade materials' },
  ];

  const flooringTypes = [
    { value: 'ceramic', label: 'Ceramic Tiles' },
    { value: 'porcelain', label: 'Porcelain Tiles' },
    { value: 'laminate', label: 'Laminate Flooring' },
    { value: 'hardwood', label: 'Hardwood' },
    { value: 'vinyl', label: 'Luxury Vinyl' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>Finishes &amp; Surfaces</h2>
        <p className="text-gray-600 mt-2">Choose the finishes and surface treatments for your renovation.</p>
      </div>

      {/* Paint */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Palette className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <Label>Interior Painting</Label>
                <p className="text-sm text-gray-600">Walls and ceilings painting</p>
              </div>
            </div>
            <Switch
              checked={data.finishes.paint.selected}
              onCheckedChange={(checked) => updateFinish('paint', { selected: checked })}
            />
          </div>

          {data.finishes.paint.selected && (
            <div className="pl-10 space-y-3">
              <div className="space-y-2">
                <Label className="text-sm">Quality Override (Optional)</Label>
                <Select
                  value={data.finishes.paint.qualityTier || ''}
                  onValueChange={(value) => updateFinish('paint', { qualityTier: value || undefined })}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder={`Use default (${data.qualityTier})`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Use default quality</SelectItem>
                    {qualityOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label} - {option.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Flooring */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Grid3X3 className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <Label>Flooring</Label>
                <p className="text-sm text-gray-600">New floor installation</p>
              </div>
            </div>
            <Switch
              checked={data.finishes.flooring.selected}
              onCheckedChange={(checked) => updateFinish('flooring', { selected: checked })}
            />
          </div>

          {data.finishes.flooring.selected && (
            <div className="pl-10 space-y-3">
              <div className="space-y-2">
                <Label className="text-sm">Flooring Type</Label>
                <Select
                  value={data.finishes.flooring.type}
                  onValueChange={(value) => updateFinish('flooring', { type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {flooringTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Quality Override (Optional)</Label>
                <Select
                  value={data.finishes.flooring.qualityTier || ''}
                  onValueChange={(value) => updateFinish('flooring', { qualityTier: value || undefined })}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder={`Use default (${data.qualityTier})`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Use default quality</SelectItem>
                    {qualityOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label} - {option.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Gypsum Board */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Square className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <Label>Gypsum Board (Drywall)</Label>
                <p className="text-sm text-gray-600">Wall and ceiling drywall installation</p>
              </div>
            </div>
            <Switch
              checked={data.finishes.gypsumBoard.selected}
              onCheckedChange={(checked) => updateFinish('gypsumBoard', { selected: checked })}
            />
          </div>

          {data.finishes.gypsumBoard.selected && (
            <div className="pl-10 space-y-3">
              <div className="space-y-2">
                <Label className="text-sm">Quality Override (Optional)</Label>
                <Select
                  value={data.finishes.gypsumBoard.qualityTier || ''}
                  onValueChange={(value) => updateFinish('gypsumBoard', { qualityTier: value || undefined })}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder={`Use default (${data.qualityTier})`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Use default quality</SelectItem>
                    {qualityOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label} - {option.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Summary */}
      {(data.finishes.paint.selected || data.finishes.flooring.selected || data.finishes.gypsumBoard.selected) && (
        <Card className="p-4 bg-green-50 border-green-200">
          <h4 className="font-medium text-green-900 mb-2">Selected Finishes</h4>
          <div className="space-y-1 text-sm text-green-800">
            {data.finishes.paint.selected && <p>• Interior painting included</p>}
            {data.finishes.flooring.selected && <p>• {flooringTypes.find(t => t.value === data.finishes.flooring.type)?.label} flooring</p>}
            {data.finishes.gypsumBoard.selected && <p>• Gypsum board installation</p>}
          </div>
        </Card>
      )}
    </div>
  );
};