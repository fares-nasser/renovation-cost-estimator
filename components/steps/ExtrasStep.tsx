import React from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { 
  Smartphone, 
  VolumeX, 
  FileText, 
  UserCheck, 
  Trash2, 
  Accessibility,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { Badge } from '../ui/badge';

interface ExtrasStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
}

const extraServices = [
  {
    key: 'smartHome' as const,
    icon: Smartphone,
    title: 'Smart Home Wiring',
    description: 'Cat6 ethernet, smart switches, home automation prep',
    price: 5000,
    priceType: 'fixed' as const,
  },
  {
    key: 'soundproofing' as const,
    icon: VolumeX,
    title: 'Soundproofing',
    description: 'Acoustic insulation for walls and ceilings',
    price: 30,
    priceType: 'per_sqm' as const,
  },
  {
    key: 'permits' as const,
    icon: FileText,
    title: 'Permits & Design Drawings',
    description: 'Building permits, architectural plans, approvals',
    price: 2000,
    priceType: 'fixed' as const,
  },
  {
    key: 'projectManagement' as const,
    icon: UserCheck,
    title: 'Project Management',
    description: 'Professional supervision and coordination',
    price: 15,
    priceType: 'percentage' as const,
  },
  {
    key: 'debrisRemoval' as const,
    icon: Trash2,
    title: 'Debris Removal',
    description: 'Construction waste cleanup and disposal',
    price: 1500,
    priceType: 'fixed' as const,
  },
  {
    key: 'accessibility' as const,
    icon: Accessibility,
    title: 'Accessibility Features',
    description: 'Wider doors, grab bars, zero-step showers',
    price: 3000,
    priceType: 'fixed' as const,
  },
];

export const ExtrasStep: React.FC<ExtrasStepProps> = ({ data, updateData }) => {
  const updateExtra = (key: keyof typeof data.extras, value: boolean) => {
    updateData({
      extras: {
        ...data.extras,
        [key]: value,
      },
    });
  };

  const calculateExtraCost = (service: typeof extraServices[0]) => {
    if (!data.extras[service.key]) return 0;
    
    switch (service.priceType) {
      case 'fixed':
        return service.price;
      case 'per_sqm':
        return service.price * data.apartmentSize;
      case 'percentage':
        // For percentage, we'll estimate based on a base project cost
        // This is simplified - in reality it would be calculated after all other costs
        return service.price * 100; // Placeholder for percentage calculation
      default:
        return 0;
    }
  };

  const formatPrice = (service: typeof extraServices[0]) => {
    switch (service.priceType) {
      case 'fixed':
        return `$${service.price.toLocaleString()}`;
      case 'per_sqm':
        return `$${service.price}/m²`;
      case 'percentage':
        return `${service.price}% of total`;
      default:
        return '';
    }
  };

  const selectedExtras = extraServices.filter(service => data.extras[service.key]);
  const totalExtrasCost = extraServices.reduce((total, service) => total + calculateExtraCost(service), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2>Additional Services &amp; Features</h2>
        <p className="text-gray-600 mt-2">Select extra services and special features for your renovation.</p>
      </div>

      {/* Extra Services Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {extraServices.map((service) => {
          const IconComponent = service.icon;
          const isSelected = data.extras[service.key];
          const estimatedCost = calculateExtraCost(service);
          
          return (
            <Card 
              key={service.key} 
              className={`p-4 transition-all duration-200 ${
                isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <Label className="cursor-pointer">{service.title}</Label>
                      <p className="text-xs text-gray-500 mt-1">{service.description}</p>
                    </div>
                  </div>
                  <Switch
                    checked={isSelected}
                    onCheckedChange={(checked) => updateExtra(service.key, checked)}
                  />
                </div>

                <div className="flex items-center justify-between pl-10">
                  <Badge variant="outline" className="text-xs">
                    {formatPrice(service)}
                  </Badge>
                  {isSelected && estimatedCost > 0 && (
                    <span className="text-sm font-medium text-blue-700">
                      ${estimatedCost.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Special Note for Project Management */}
      {data.extras.projectManagement && (
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="flex items-start gap-3">
            <UserCheck className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-900">Project Management Included</h4>
              <p className="text-sm text-amber-800 mt-1">
                Professional project management includes daily supervision, quality control, 
                scheduling coordination, and regular progress updates. The final cost will be 
                calculated as 15% of your total renovation budget.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Extras Summary */}
      {selectedExtras.length > 0 && (
        <Card className="p-4 bg-gray-50">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h4 className="font-medium">Selected Additional Services</h4>
            </div>
            
            <div className="space-y-2">
              {selectedExtras.map((service) => {
                const cost = calculateExtraCost(service);
                return (
                  <div key={service.key} className="flex justify-between items-center text-sm">
                    <span>{service.title}</span>
                    <span className="font-medium">
                      {cost > 0 ? `$${cost.toLocaleString()}` : formatPrice(service)}
                    </span>
                  </div>
                );
              })}
              
              {totalExtrasCost > 0 && (
                <div className="border-t pt-2 flex justify-between items-center font-medium">
                  <span>Estimated Additional Services Cost</span>
                  <span className="text-lg">${totalExtrasCost.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* No extras selected */}
      {selectedExtras.length === 0 && (
        <Card className="p-6 text-center border-dashed border-2">
          <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h3 className="font-medium text-gray-900 mb-2">No additional services selected</h3>
          <p className="text-sm text-gray-600">
            Additional services are optional. You can proceed without them or select 
            services that would enhance your renovation project.
          </p>
        </Card>
      )}

      {/* Cost Savings Tip */}
      <Card className="p-4 bg-green-50 border-green-200">
        <div className="flex items-start gap-3">
          <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">💡 Cost Optimization Tip</h4>
            <p className="text-sm text-green-800 mt-1">
              Consider bundling services like debris removal and project management for better coordination. 
              Smart home wiring is most cost-effective when done during initial electrical work.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};