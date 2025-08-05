import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { ChefHat, Calculator, Edit3 } from 'lucide-react';

interface KitchenStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const KitchenStep: React.FC<KitchenStepProps> = ({ data, updateData }) => {
  const updateKitchen = (updates: Partial<typeof data.kitchen>) => {
    updateData({ kitchen: { ...data.kitchen, ...updates } });
  };

  const getEstimatedKitchenSize = () => {
    return Math.round(data.apartmentSize * 0.1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Kitchen</h2>
        <p className="text-gray-600 mt-2">Configure your kitchen renovation specifications.</p>
      </div>

      {/* Kitchen Renovation Toggle */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <ChefHat className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <Label>Kitchen Renovation</Label>
              <p className="text-sm text-gray-600">Include kitchen in renovation project</p>
            </div>
          </div>
          <Switch
            checked={data.kitchen.renovate}
            onCheckedChange={(checked) => updateKitchen({ renovate: checked })}
          />
        </div>
      </Card>

      {/* Kitchen Configuration */}
      {data.kitchen.renovate && (
        <>
          {/* Kitchen Size Selection */}
          <Card className="p-4">
            <div className="space-y-4">
              <h3>Kitchen Size</h3>
              <p className="text-sm text-gray-600">How would you like to specify your kitchen size?</p>
              
              <RadioGroup
                value={data.kitchen.sizeOption}
                onValueChange={(value: 'manual' | 'auto') => updateKitchen({ sizeOption: value })}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="auto" id="auto" />
                  <div className="flex items-center gap-2 flex-1">
                    <Calculator className="w-4 h-4 text-blue-600" />
                    <div>
                      <Label htmlFor="auto" className="cursor-pointer">Auto-estimate</Label>
                      <p className="text-sm text-gray-500">
                        Estimate as 10% of total apartment size ({getEstimatedKitchenSize()}m²)
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="manual" id="manual" />
                  <div className="flex items-center gap-2 flex-1">
                    <Edit3 className="w-4 h-4 text-green-600" />
                    <div className="flex-1">
                      <Label htmlFor="manual" className="cursor-pointer">Manual entry</Label>
                      <p className="text-sm text-gray-500">Enter exact kitchen size</p>
                    </div>
                  </div>
                </div>
              </RadioGroup>

              {data.kitchen.sizeOption === 'manual' && (
                <div className="pl-6 space-y-2">
                  <Label htmlFor="manualSize">Kitchen Size (m²)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="manualSize"
                      type="number"
                      min="1"
                      value={data.kitchen.manualSize || ''}
                      onChange={(e) => updateKitchen({ manualSize: parseInt(e.target.value) || 0 })}
                      placeholder="Enter kitchen size"
                      className="w-32"
                    />
                    <span className="text-sm text-gray-500">m²</span>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Renovation Scope */}
          <Card className="p-4">
            <div className="space-y-4">
              <h3>Renovation Scope</h3>
              <Select
                value={data.kitchen.scope}
                onValueChange={(value) => updateKitchen({ scope: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">
                    <div className="flex flex-col items-start">
                      <span>Full Kitchen Renovation</span>
                      <span className="text-xs text-gray-500">Cabinets, countertops, plumbing, electrical</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="partial">
                    <div className="flex flex-col items-start">
                      <span>Partial Renovation</span>
                      <span className="text-xs text-gray-500">Countertops, backsplash, some updates</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="cosmetic">
                    <div className="flex flex-col items-start">
                      <span>Cosmetic Updates</span>
                      <span className="text-xs text-gray-500">Paint, hardware, minor improvements</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Cabinet and Countertop Materials */}
          {(data.kitchen.scope === 'full' || data.kitchen.scope === 'partial') && (
            <Card className="p-4">
              <h3 className="mb-4">Materials</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Cabinet Material</Label>
                  <Select
                    value={data.kitchen.cabinetMaterial}
                    onValueChange={(value) => updateKitchen({ cabinetMaterial: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="laminate">Laminate</SelectItem>
                      <SelectItem value="wood-veneer">Wood Veneer</SelectItem>
                      <SelectItem value="solid-wood">Solid Wood</SelectItem>
                      <SelectItem value="high-gloss">High Gloss</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Countertop Type</Label>
                  <Select
                    value={data.kitchen.countertopType}
                    onValueChange={(value) => updateKitchen({ countertopType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="laminate">Laminate</SelectItem>
                      <SelectItem value="quartz">Quartz</SelectItem>
                      <SelectItem value="granite">Granite</SelectItem>
                      <SelectItem value="marble">Marble</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}

          {/* Kitchen Summary */}
          <Card className="p-4 bg-orange-50 border-orange-200">
            <h4 className="font-medium text-orange-900 mb-2">✓ Kitchen Configuration</h4>
            <div className="space-y-1 text-sm text-orange-800">
              <p>• Kitchen size: {data.kitchen.sizeOption === 'manual' ? `${data.kitchen.manualSize}m²` : `${getEstimatedKitchenSize()}m² (auto-estimated)`}</p>
              <p>• Renovation scope: {data.kitchen.scope}</p>
              {(data.kitchen.scope === 'full' || data.kitchen.scope === 'partial') && (
                <>
                  <p>• Cabinet material: {data.kitchen.cabinetMaterial}</p>
                  <p>• Countertop type: {data.kitchen.countertopType}</p>
                </>
              )}
            </div>
          </Card>
        </>
      )}

      {/* No kitchen renovation */}
      {!data.kitchen.renovate && (
        <Card className="p-6 text-center border-dashed border-2">
          <ChefHat className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="font-medium text-gray-900 mb-2">Kitchen renovation not included</h3>
          <p className="text-sm text-gray-600">
            Your kitchen will not be included in the renovation estimate. 
            Turn on the toggle above if you want to include kitchen work.
          </p>
        </Card>
      )}
    </div>
  );
};