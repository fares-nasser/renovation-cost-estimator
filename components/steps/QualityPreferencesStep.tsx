import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Star, StarHalf } from 'lucide-react';

interface QualityPreferencesStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const QualityPreferencesStep: React.FC<QualityPreferencesStepProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2>Quality Preferences</h2>
        <p className="text-gray-600 mt-2">Choose your preferred quality level for materials and finishes.</p>
      </div>

      {/* Quality Tier Selection */}
      <Card className="p-6">
        <h3 className="mb-4">Overall Quality Level</h3>
        <RadioGroup
          value={data.qualityTier}
          onValueChange={(value: 'high' | 'medium' | 'low') => updateData({ qualityTier: value })}
          className="space-y-4"
        >
          <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <RadioGroupItem value="high" id="high" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Label htmlFor="high" className="cursor-pointer">High Quality</Label>
                <div className="flex">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
              <p className="text-sm text-gray-600">Premium materials and finishes</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <RadioGroupItem value="medium" id="medium" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Label htmlFor="medium" className="cursor-pointer">Medium Quality</Label>
                <div className="flex">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <StarHalf className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
              <p className="text-sm text-gray-600">Good quality materials, balanced approach</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <RadioGroupItem value="low" id="low" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Label htmlFor="low" className="cursor-pointer">Commercial Quality</Label>
                <div className="flex">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
              <p className="text-sm text-gray-600">Commercial-grade materials, functional focus</p>
            </div>
          </div>
        </RadioGroup>
      </Card>

      {/* Quality Override Notice */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h4 className="font-medium text-blue-900 mb-2">💡 Quality Customization</h4>
        <p className="text-sm text-blue-800">
          You can override the quality level for specific items in later steps. This setting serves as your default preference for all materials and finishes.
        </p>
      </Card>
    </div>
  );
};