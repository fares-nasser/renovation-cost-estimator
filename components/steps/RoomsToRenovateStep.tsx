import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Home, Bath, ChefHat, Bed, DoorOpen, TreePine } from 'lucide-react';

interface RoomsToRenovateStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

const roomIcons = {
  'Living Room': Home,
  'Bedrooms': Bed,
  'Bathrooms': Bath,
  'Kitchen': ChefHat,
  'Hallways': DoorOpen,
  'Balcony': TreePine,
};

export const RoomsToRenovateStep: React.FC<RoomsToRenovateStepProps> = ({ data, updateData }) => {
  const updateRoom = (roomName: string, updates: Partial<{ selected: boolean; scope: string }>) => {
    const newRooms = {
      ...data.selectedRooms,
      [roomName]: {
        ...data.selectedRooms[roomName],
        ...updates,
      },
    };
    updateData({ selectedRooms: newRooms });
  };

  const selectedCount = Object.values(data.selectedRooms).filter(room => room.selected).length;

  return (
    <div className="space-y-6">
      <div>
        <h2>Rooms to Renovate</h2>
        <p className="text-gray-600 mt-2">Select which areas of your apartment you want to renovate.</p>
        {selectedCount > 0 && (
          <p className="text-sm text-green-600 mt-1">
            {selectedCount} room{selectedCount !== 1 ? 's' : ''} selected for renovation
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(data.selectedRooms).map(([roomName, roomData]) => {
          const IconComponent = roomIcons[roomName as keyof typeof roomIcons];
          
          return (
            <Card key={roomName} className={`p-4 transition-all duration-200 ${
              roomData.selected ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-md'
            }`}>
              <div className="space-y-4">
                {/* Room Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      roomData.selected ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <Label className="cursor-pointer">{roomName}</Label>
                      <p className="text-xs text-gray-500">
                        {roomName === 'Kitchen' ? 'Full kitchen renovation' : 
                         roomName === 'Bathrooms' ? 'Complete bathroom remodel' :
                         roomName === 'Balcony' ? 'Outdoor area renovation' :
                         'Interior space renovation'}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={roomData.selected}
                    onCheckedChange={(checked) => updateRoom(roomName, { selected: checked })}
                  />
                </div>

                {/* Scope Selection */}
                {roomData.selected && (
                  <div className="space-y-2 pl-10">
                    <Label className="text-sm">Renovation Scope</Label>
                    <Select
                      value={roomData.scope}
                      onValueChange={(value) => updateRoom(roomName, { scope: value })}
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">
                          <div className="flex flex-col items-start">
                            <span>Full Renovation</span>
                            <span className="text-xs text-gray-500">Complete renovation of the space</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="partial">
                          <div className="flex flex-col items-start">
                            <span>Partial Renovation</span>
                            <span className="text-xs text-gray-500">Selected improvements only</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="specific">
                          <div className="flex flex-col items-start">
                            <span>Specific Items</span>
                            <span className="text-xs text-gray-500">Individual components only</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {selectedCount === 0 && (
        <Card className="p-6 text-center border-dashed border-2">
          <Home className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="font-medium text-gray-900 mb-2">No rooms selected</h3>
          <p className="text-sm text-gray-600">
            Select at least one room to continue with your renovation estimate.
          </p>
        </Card>
      )}

      {selectedCount > 0 && (
        <Card className="p-4 bg-green-50 border-green-200">
          <h4 className="font-medium text-green-900 mb-2">✓ Great Choice!</h4>
          <p className="text-sm text-green-800">
            You've selected {selectedCount} room{selectedCount !== 1 ? 's' : ''} for renovation. 
            The scope selections help us provide more accurate estimates for each space.
          </p>
        </Card>
      )}
    </div>
  );
};