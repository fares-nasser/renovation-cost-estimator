import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { DoorOpen, DoorClosed, Shield, Volume2 } from 'lucide-react';

interface DoorsStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const DoorsStep: React.FC<DoorsStepProps> = ({ data, updateData }) => {
  const materialOptions = [
    { value: 'standard', label: 'Standard Wood' },
    { value: 'solid-wood', label: 'Solid Wood' },
    { value: 'composite', label: 'Composite' },
    { value: 'metal', label: 'Metal/Steel' },
    { value: 'glass', label: 'Glass Panel' },
  ];

  const ratingOptions = [
    { value: 'standard', label: 'Standard' },
    { value: 'fire-rated', label: 'Fire Rated' },
    { value: 'soundproof', label: 'Soundproof' },
    { value: 'security', label: 'Security Grade' },
    { value: 'both', label: 'Fire + Sound' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>Doors</h2>
        <p className="text-gray-600 mt-2">Specify the number and type of doors to be installed or replaced.</p>
      </div>

      {/* Door Counts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Interior Doors */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DoorOpen className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3>Interior Doors</h3>
                <p className="text-sm text-gray-600">Bedroom, bathroom, closet doors</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label htmlFor="interiorDoors" className="min-w-0 flex-1">Number of doors</Label>
                <Input
                  id="interiorDoors"
                  type="number"
                  min="0"
                  value={data.interiorDoors}
                  onChange={(e) => updateData({ interiorDoors: parseInt(e.target.value) || 0 })}
                  className="w-20"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Exterior Doors */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DoorClosed className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3>Exterior Doors</h3>
                <p className="text-sm text-gray-600">Main entrance, balcony doors</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label htmlFor="exteriorDoors" className="min-w-0 flex-1">Number of doors</Label>
                <Input
                  id="exteriorDoors"
                  type="number"
                  min="0"
                  value={data.exteriorDoors}
                  onChange={(e) => updateData({ exteriorDoors: parseInt(e.target.value) || 0 })}
                  className="w-20"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Door Specifications */}
      {(data.interiorDoors > 0 || data.exteriorDoors > 0) && (
        <Card className="p-4">
          <h3 className="mb-4">Door Specifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Material Selection */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>Door Material</Label>
                <Shield className="w-4 h-4 text-gray-400" />
              </div>
              <Select
                value={data.doorMaterial}
                onValueChange={(value) => updateData({ doorMaterial: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {materialOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Rating Selection */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>Special Rating</Label>
                <Volume2 className="w-4 h-4 text-gray-400" />
              </div>
              <Select
                value={data.doorRating}
                onValueChange={(value) => updateData({ doorRating: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ratingOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      )}

      {/* Door Summary */}
      {(data.interiorDoors > 0 || data.exteriorDoors > 0) && (
        <Card className="p-4 bg-gray-50">
          <h4 className="font-medium mb-3">Door Selection Summary</h4>
          <div className="space-y-2 text-sm">
            {data.interiorDoors > 0 && (
              <p>• {data.interiorDoors} interior door{data.interiorDoors !== 1 ? 's' : ''} ({data.doorMaterial}, {data.doorRating})</p>
            )}
            {data.exteriorDoors > 0 && (
              <p>• {data.exteriorDoors} exterior door{data.exteriorDoors !== 1 ? 's' : ''} ({data.doorMaterial}, {data.doorRating})</p>
            )}
          </div>
        </Card>
      )}

      {/* No doors selected */}
      {data.interiorDoors === 0 && data.exteriorDoors === 0 && (
        <Card className="p-6 text-center border-dashed border-2">
          <DoorOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="font-medium text-gray-900 mb-2">No doors selected</h3>
          <p className="text-sm text-gray-600">
            If you don't need door installation or replacement, you can skip this step.
          </p>
        </Card>
      )}
    </div>
  );
};