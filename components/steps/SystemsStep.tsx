import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';
import { Zap, Droplets, Wind, Hammer, Sun, Battery } from 'lucide-react';

interface SystemsStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

export const SystemsStep: React.FC<SystemsStepProps> = ({ data, updateData }) => {
  const updateElectrical = (updates: Partial<typeof data.electrical>) => {
    updateData({ electrical: { ...data.electrical, ...updates } });
  };

  const updatePlumbing = (updates: Partial<typeof data.plumbing>) => {
    updateData({ plumbing: { ...data.plumbing, ...updates } });
  };

  const updateHvac = (updates: Partial<typeof data.hvac>) => {
    updateData({ hvac: { ...data.hvac, ...updates } });
  };

  const updateStructural = (updates: Partial<typeof data.structural>) => {
    updateData({ structural: { ...data.structural, ...updates } });
  };

  const updateAlternativePower = (updates: Partial<typeof data.alternativePower>) => {
    updateData({ alternativePower: { ...data.alternativePower, ...updates } });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Systems</h2>
        <p className="text-gray-600 mt-2">Configure electrical, plumbing, HVAC, and structural modifications.</p>
      </div>

      {/* Electrical Systems */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Zap className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <h3>Electrical Work</h3>
              <p className="text-sm text-gray-600">Electrical system upgrades and installations</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Full Rewiring</Label>
                <Switch
                  checked={data.electrical.fullRewiring}
                  onCheckedChange={(checked) => updateElectrical({ fullRewiring: checked })}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Panel Upgrade</Label>
                <Switch
                  checked={data.electrical.panelUpgrade}
                  onCheckedChange={(checked) => updateElectrical({ panelUpgrade: checked })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Additional Outlets</Label>
            <div className="flex items-center gap-4">
              <Input
                type="number"
                min="0"
                value={data.electrical.newOutlets}
                onChange={(e) => updateElectrical({ newOutlets: parseInt(e.target.value) || 0 })}
                className="w-20"
              />
              <span className="text-sm text-gray-600">outlets</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Plumbing Systems */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Droplets className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3>Plumbing Work</h3>
              <p className="text-sm text-gray-600">Water supply and drainage systems</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Kitchen Plumbing Points</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  min="0"
                  value={data.plumbing.kitchenPoints}
                  onChange={(e) => updatePlumbing({ kitchenPoints: parseInt(e.target.value) || 0 })}
                  className="w-20"
                />
                <span className="text-sm text-gray-600">points</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Bathroom Plumbing Points</Label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  min="0"
                  value={data.plumbing.bathroomPoints}
                  onChange={(e) => updatePlumbing({ bathroomPoints: parseInt(e.target.value) || 0 })}
                  className="w-20"
                />
                <span className="text-sm text-gray-600">points</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Water Heater Type</Label>
            <Select
              value={data.plumbing.waterHeaterType}
              onValueChange={(value) => updatePlumbing({ waterHeaterType: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electric">Electric Water Heater</SelectItem>
                <SelectItem value="gas">Gas Water Heater</SelectItem>
                <SelectItem value="solar">Solar Water Heater</SelectItem>
                <SelectItem value="tankless">Tankless Water Heater</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* HVAC Systems */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Wind className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3>HVAC System</h3>
              <p className="text-sm text-gray-600">Heating, ventilation, and air conditioning</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>System Type</Label>
            <Select
              value={data.hvac.type}
              onValueChange={(value) => updateHvac({ type: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="split">Split System AC</SelectItem>
                <SelectItem value="central">Central Air Conditioning</SelectItem>
                <SelectItem value="vrf">VRF System</SelectItem>
                <SelectItem value="underfloor">Underfloor Heating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Structural Changes */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Hammer className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h3>Structural Changes</h3>
              <p className="text-sm text-gray-600">Wall modifications and structural work</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Wall Modifications</Label>
              <Select
                value={data.structural.changes}
                onValueChange={(value) => updateStructural({ changes: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no">No wall changes</SelectItem>
                  <SelectItem value="remove">Remove/demolish walls</SelectItem>
                  <SelectItem value="add">Add new walls</SelectItem>
                  <SelectItem value="both">Both remove and add walls</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {data.structural.changes !== 'no' && (
              <div className="space-y-2">
                <Label>Estimated Wall Length (meters)</Label>
                <div className="flex items-center gap-4">
                  <Input
                    type="number"
                    min="0"
                    step="0.5"
                    value={data.structural.wallLength}
                    onChange={(e) => updateStructural({ wallLength: parseFloat(e.target.value) || 0 })}
                    className="w-24"
                  />
                  <span className="text-sm text-gray-600">meters</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Alternative Power */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Sun className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3>Alternative Power</h3>
              <p className="text-sm text-gray-600">Solar panels and backup power systems</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Solar Panels */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Solar Panels</Label>
                <Switch
                  checked={data.alternativePower.solarPanels.selected}
                  onCheckedChange={(checked) => 
                    updateAlternativePower({ 
                      solarPanels: { ...data.alternativePower.solarPanels, selected: checked }
                    })
                  }
                />
              </div>
              
              {data.alternativePower.solarPanels.selected && (
                <div className="pl-4 space-y-3">
                  <div className="space-y-2">
                    <Label>System Size: {data.alternativePower.solarPanels.kWp} kWp</Label>
                    <Slider
                      value={[data.alternativePower.solarPanels.kWp]}
                      onValueChange={([value]) => 
                        updateAlternativePower({ 
                          solarPanels: { ...data.alternativePower.solarPanels, kWp: value }
                        })
                      }
                      max={20}
                      min={3}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Battery Storage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Lithium Battery Storage</Label>
                <Switch
                  checked={data.alternativePower.lithiumBattery.selected}
                  onCheckedChange={(checked) => 
                    updateAlternativePower({ 
                      lithiumBattery: { ...data.alternativePower.lithiumBattery, selected: checked }
                    })
                  }
                />
              </div>
              
              {data.alternativePower.lithiumBattery.selected && (
                <div className="pl-4 space-y-3">
                  <div className="space-y-2">
                    <Label>Capacity: {data.alternativePower.lithiumBattery.kWh} kWh</Label>
                    <Slider
                      value={[data.alternativePower.lithiumBattery.kWh]}
                      onValueChange={([value]) => 
                        updateAlternativePower({ 
                          lithiumBattery: { ...data.alternativePower.lithiumBattery, kWh: value }
                        })
                      }
                      max={50}
                      min={5}
                      step={5}
                      className="w-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Backup Power */}
            <div className="flex items-center justify-between">
              <div>
                <Label>Backup Power System</Label>
                <p className="text-xs text-gray-500">Water pump and emergency power</p>
              </div>
              <Switch
                checked={data.alternativePower.backupPower}
                onCheckedChange={(checked) => updateAlternativePower({ backupPower: checked })}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};