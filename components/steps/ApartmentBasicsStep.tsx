import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { HelpCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

interface ApartmentBasicsStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const ApartmentBasicsStep: React.FC<ApartmentBasicsStepProps> = ({ data, updateData }) => {
  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div>
          <h2>Apartment Basics</h2>
          <p className="text-gray-600 mt-2">Let's start with the basic information about your apartment.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Apartment Size */}
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Label htmlFor="apartmentSize">Apartment Size</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <HelpCircle className="w-4 h-4 text-gray-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Total living area in square meters</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id="apartmentSize"
                  type="number"
                  value={data.apartmentSize}
                  onChange={(e) => updateData({ apartmentSize: parseInt(e.target.value) || 0 })}
                  className="flex-1"
                />
                <span className="text-sm text-gray-500">m²</span>
              </div>
            </div>
          </Card>

          {/* Ceiling Height */}
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Label htmlFor="ceilingHeight">Ceiling Height</Label>
                <Tooltip>
                  <TooltipTrigger>
                    <HelpCircle className="w-4 h-4 text-gray-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Height from floor to ceiling</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  id="ceilingHeight"
                  type="number"
                  step="0.1"
                  value={data.ceilingHeight}
                  onChange={(e) => updateData({ ceilingHeight: parseFloat(e.target.value) || 0 })}
                  className="flex-1"
                />
                <span className="text-sm text-gray-500">m</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Room Counts */}
        <Card className="p-4">
          <h3 className="mb-4">Room Configuration</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Number of Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                min="1"
                value={data.bathrooms}
                onChange={(e) => updateData({ bathrooms: parseInt(e.target.value) || 1 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kitchens">Number of Kitchens</Label>
              <Input
                id="kitchens"
                type="number"
                min="1"
                value={data.kitchens}
                onChange={(e) => updateData({ kitchens: parseInt(e.target.value) || 1 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rooms">Total Rooms</Label>
              <Input
                id="rooms"
                type="number"
                min="1"
                value={data.rooms}
                onChange={(e) => updateData({ rooms: parseInt(e.target.value) || 1 })}
              />
            </div>
          </div>
        </Card>

        {/* Site Accessibility */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Label>Site Accessibility</Label>
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="w-4 h-4 text-gray-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Affects material delivery and labor costs</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <RadioGroup
              value={data.siteAccessibility}
              onValueChange={(value) => updateData({ siteAccessibility: value })}
              className="grid md:grid-cols-3 gap-4"
            >
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="ground-floor" id="ground-floor" />
                <Label htmlFor="ground-floor" className="flex-1 cursor-pointer">
                  Ground Floor
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="elevator" id="elevator" />
                <Label htmlFor="elevator" className="flex-1 cursor-pointer">
                  Elevator Available
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="no-elevator" id="no-elevator" />
                <Label htmlFor="no-elevator" className="flex-1 cursor-pointer">
                  No Elevator
                </Label>
              </div>
            </RadioGroup>
          </div>
        </Card>
      </div>
    </TooltipProvider>
  );
};