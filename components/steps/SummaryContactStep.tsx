import React, { useState } from 'react';
import { RenovationData } from '../../App';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import { Button } from '../ui/button';
import { 
  DollarSign, 
  Home, 
  Palette, 
  Zap, 
  DoorOpen, 
  ChefHat, 
  CheckCircle,
  Download,
  Mail,
  Phone,
  Calculator,
  MessageCircle
} from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';

interface SummaryContactStepProps {
  data: RenovationData;
  updateData: (newData: Partial<RenovationData>) => void;
  estimatedTotal: number;
}

export const SummaryContactStep: React.FC<SummaryContactStepProps> = ({ 
  data, 
  updateData, 
  estimatedTotal 
}) => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [showFinalEstimate, setShowFinalEstimate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateContact = (updates: Partial<typeof data.contact>) => {
    updateData({ contact: { ...data.contact, ...updates } });
  };

  const handleCalculateClick = () => {
    setShowContactForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.contact.name || !data.contact.phone || !data.contact.consent) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowFinalEstimate(true);
  };

  const costBreakdown = [
    {
      category: 'Base Renovation',
      icon: Home,
      cost: data.apartmentSize * 500 * (data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7),
      details: `${data.apartmentSize}m² × ${data.qualityTier} quality`,
    },
    {
      category: 'Room Renovations',
      icon: Home,
      cost: Object.entries(data.selectedRooms).reduce((total, [room, config]) => {
        if (!config.selected) return total;
        const roomCost = room === 'Kitchen' ? 8000 : room === 'Bathrooms' ? 6000 : 2000;
        const scopeMultiplier = config.scope === 'full' ? 1 : config.scope === 'partial' ? 0.6 : 0.3;
        const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
        return total + roomCost * scopeMultiplier * qualityMultiplier;
      }, 0),
      details: `${Object.values(data.selectedRooms).filter(r => r.selected).length} rooms selected`,
    },
    {
      category: 'Finishes & Surfaces',
      icon: Palette,
      cost: (() => {
        let total = 0;
        const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
        if (data.finishes.paint.selected) total += data.apartmentSize * 15 * qualityMultiplier;
        if (data.finishes.flooring.selected) {
          const flooringRate = data.finishes.flooring.type === 'ceramic' ? 40 : 60;
          total += data.apartmentSize * flooringRate * qualityMultiplier;
        }
        if (data.finishes.gypsumBoard.selected) total += data.apartmentSize * 25 * qualityMultiplier;
        return total;
      })(),
      details: [
        data.finishes.paint.selected && 'Paint',
        data.finishes.flooring.selected && `${data.finishes.flooring.type} flooring`,
        data.finishes.gypsumBoard.selected && 'Gypsum board',
      ].filter(Boolean).join(', ') || 'None selected',
    },
    {
      category: 'Systems (Electrical, Plumbing, HVAC)',
      icon: Zap,
      cost: (() => {
        let total = 0;
        const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
        
        // Electrical
        if (data.electrical.fullRewiring) total += data.apartmentSize * 50 * qualityMultiplier;
        total += data.electrical.newOutlets * 150 * qualityMultiplier;
        if (data.electrical.panelUpgrade) total += 2500 * qualityMultiplier;
        
        // Plumbing
        total += data.plumbing.kitchenPoints * 800 * qualityMultiplier;
        total += data.plumbing.bathroomPoints * 600 * qualityMultiplier;
        
        // HVAC
        const hvacCosts = { split: 3000, central: 8000, vrf: 12000, underfloor: 6000 };
        total += (hvacCosts[data.hvac.type as keyof typeof hvacCosts] || 3000) * qualityMultiplier;
        
        // Structural
        if (data.structural.changes !== 'no') {
          total += data.structural.wallLength * 200 * qualityMultiplier;
        }
        
        return total;
      })(),
      details: `${data.hvac.type} HVAC, ${data.electrical.newOutlets} outlets, ${data.plumbing.kitchenPoints + data.plumbing.bathroomPoints} plumbing points`,
    },
    {
      category: 'Doors',
      icon: DoorOpen,
      cost: (() => {
        const materialMult = data.doorMaterial === 'solid-wood' ? 1.5 : data.doorMaterial === 'metal' ? 1.8 : 1;
        const ratingMult = data.doorRating === 'fire-rated' ? 1.3 : data.doorRating === 'soundproof' ? 1.4 : 1;
        const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
        return (data.interiorDoors * 800 + data.exteriorDoors * 1300) * materialMult * ratingMult * qualityMultiplier;
      })(),
      details: `${data.interiorDoors} interior, ${data.exteriorDoors} exterior doors`,
    },
    {
      category: 'Kitchen',
      icon: ChefHat,
      cost: (() => {
        if (!data.kitchen.renovate) return 0;
        const kitchenBase = data.kitchen.scope === 'full' ? 15000 : data.kitchen.scope === 'partial' ? 8000 : 3000;
        const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
        const kitchenSize = data.kitchen.sizeOption === 'manual' ? data.kitchen.manualSize : data.apartmentSize * 0.1;
        const sizeCost = kitchenSize * 200 * qualityMultiplier;
        return kitchenBase * qualityMultiplier + sizeCost;
      })(),
      details: data.kitchen.renovate ? `${data.kitchen.scope} renovation, ${data.kitchen.sizeOption === 'manual' ? data.kitchen.manualSize : Math.round(data.apartmentSize * 0.1)}m²` : 'Not included',
    }
  ];

  const finalTotal = costBreakdown.reduce((sum, item) => sum + item.cost, 0);

  // Show final estimate after form submission
  if (showFinalEstimate) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2>Your Renovation Estimate is Ready!</h2>
          <p className="text-gray-600 mt-2">Thank you for providing your details. Here's your complete renovation estimate.</p>
        </div>

        {/* Final Total Display */}
        <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <div className="text-center">
            <DollarSign className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-green-800 mb-2">
              ${finalTotal.toLocaleString()}
            </h3>
            <p className="text-green-700 text-lg">Total Estimated Renovation Cost</p>
          </div>
        </Card>

        {/* Detailed Cost Breakdown */}
        <Card className="p-6">
          <h3 className="mb-6">Detailed Cost Breakdown</h3>
          <div className="space-y-4">
            {costBreakdown.map((item, index) => {
              const IconComponent = item.icon;
              if (item.cost === 0) return null;
              
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="font-medium">{item.category}</div>
                      <div className="text-sm text-gray-600">{item.details}</div>
                    </div>
                  </div>
                  <div className="font-semibold">${item.cost.toLocaleString()}</div>
                </div>
              );
            })}

            <div className="border-t pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>Total Estimated Cost</span>
                <span className="text-green-600">${finalTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Project Summary */}
        <Card className="p-6 bg-green-50 border-green-200">
          <h4 className="font-medium text-green-900 mb-4">Project Summary</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p><strong>Apartment Size:</strong> {data.apartmentSize}m²</p>
              <p><strong>Quality Level:</strong> {data.qualityTier === 'low' ? 'Commercial' : data.qualityTier} quality</p>
              <p><strong>Site Access:</strong> {data.siteAccessibility}</p>
              <p><strong>Rooms Selected:</strong> {Object.values(data.selectedRooms).filter(r => r.selected).length}</p>
            </div>
            <div>
              <p><strong>Kitchen Renovation:</strong> {data.kitchen.renovate ? 'Yes' : 'No'}</p>
              <p><strong>Estimate Date:</strong> {new Date().toLocaleDateString()}</p>
              <p><strong>Total Rooms:</strong> {data.rooms} rooms, {data.bathrooms} bathrooms</p>
              <p><strong>Total Doors:</strong> {data.interiorDoors + data.exteriorDoors} doors</p>
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6">
          <h4 className="font-medium mb-4">Your Contact Information</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p><strong>Name:</strong> {data.contact.name}</p>
              <p><strong>Phone:</strong> {data.contact.phone}</p>
            </div>
            <div>
              <p><strong>Preferred Contact:</strong> {data.contact.contactMethod === 'whatsapp' ? 'WhatsApp' : 'Phone Call'}</p>
            </div>
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h4 className="font-medium text-blue-900 mb-4">Next Steps</h4>
          <div className="space-y-3 text-sm text-blue-800">
            <p>• Our renovation specialist will contact you within 24 hours</p>
            <p>• We'll schedule a site visit to provide a more detailed estimate</p>
            <p>• You'll receive a comprehensive project proposal and timeline</p>
            <p>• All estimates are valid for 30 days</p>
          </div>
        </Card>

        <div className="flex gap-4 justify-center">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Call Us Now
          </Button>
        </div>
      </div>
    );
  }

  // Show contact form after Calculate button is clicked
  if (showContactForm) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <Calculator className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2>Almost There!</h2>
          <p className="text-gray-600 mt-2">Please provide your contact information to receive your detailed renovation estimate.</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h4 className="font-medium mb-4">Contact Information</h4>
            <p className="text-sm text-gray-600 mb-4">
              We need your details to provide the complete renovation estimate and connect you with our specialists.
            </p>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={data.contact.name}
                onChange={(e) => updateContact({ name: e.target.value })}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={data.contact.phone}
                onChange={(e) => updateContact({ phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Preferred Contact Method *</Label>
              <RadioGroup
                value={data.contact.contactMethod}
                onValueChange={(value: 'phone' | 'whatsapp') => updateContact({ contactMethod: value })}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="phone" id="phone-contact" />
                  <div className="flex items-center gap-2 flex-1">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <Label htmlFor="phone-contact" className="cursor-pointer">Phone Call</Label>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="whatsapp" id="whatsapp-contact" />
                  <div className="flex items-center gap-2 flex-1">
                    <MessageCircle className="w-4 h-4 text-green-600" />
                    <Label htmlFor="whatsapp-contact" className="cursor-pointer">WhatsApp</Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="consent"
                checked={data.contact.consent}
                onCheckedChange={(checked) => updateContact({ consent: !!checked })}
                required
              />
              <Label htmlFor="consent" className="text-sm cursor-pointer">
                I agree to be contacted by renovation specialists and receive estimates. 
                I understand my information will be used to provide renovation services and may be shared with qualified contractors.
              </Label>
            </div>

            <Alert>
              <Mail className="h-4 w-4" />
              <AlertDescription>
                <strong>Privacy Notice:</strong> We take your privacy seriously. Your information will only be used to provide renovation estimates and connect you with qualified professionals.
              </AlertDescription>
            </Alert>

            <Button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={!data.contact.name || !data.contact.phone || !data.contact.consent || isSubmitting}
            >
              {isSubmitting ? 'Generating Your Estimate...' : 'Get My Renovation Estimate'}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  // Initial summary view with Calculate button
  return (
    <div className="space-y-6">
      <div>
        <h2>Summary &amp; Estimate</h2>
        <p className="text-gray-600 mt-2">Review your renovation selections and get your detailed cost estimate.</p>
      </div>

      {/* Project Summary */}
      <Card className="p-6">
        <h4 className="font-medium mb-4">Your Renovation Summary</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p><strong>Apartment:</strong> {data.apartmentSize}m², {data.qualityTier === 'low' ? 'Commercial' : data.qualityTier} quality</p>
            <p><strong>Rooms:</strong> {Object.values(data.selectedRooms).filter(r => r.selected).length} selected for renovation</p>
            <p><strong>Kitchen:</strong> {data.kitchen.renovate ? `${data.kitchen.scope} renovation` : 'Not included'}</p>
            <p><strong>Finishes:</strong> {[
              data.finishes.paint.selected && 'Paint',
              data.finishes.flooring.selected && 'Flooring',
              data.finishes.gypsumBoard.selected && 'Drywall'
            ].filter(Boolean).join(', ') || 'None selected'}</p>
          </div>
          <div className="space-y-2">
            <p><strong>Doors:</strong> {data.interiorDoors + data.exteriorDoors} total ({data.doorMaterial})</p>
            <p><strong>HVAC:</strong> {data.hvac.type} system</p>
            <p><strong>Electrical:</strong> {data.electrical.fullRewiring ? 'Full rewiring' : 'Partial work'}</p>
            <p><strong>Alternative Power:</strong> {data.alternativePower.solarPanels.selected || data.alternativePower.lithiumBattery.selected ? 'Included' : 'Not included'}</p>
          </div>
        </div>
      </Card>

      {/* Calculate Button */}
      <Card className="p-8 text-center">
        <Calculator className="w-16 h-16 text-blue-600 mx-auto mb-4" />
        <h3 className="mb-4">Ready to Get Your Estimate?</h3>
        <p className="text-gray-600 mb-6">
          Based on your selections, we'll calculate a detailed renovation estimate for your project.
        </p>
        <Button 
          onClick={handleCalculateClick}
          className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
        >
          Calculate My Renovation Cost
        </Button>
      </Card>

      {/* Trust Indicators */}
      <Card className="p-4 bg-gray-50">
        <div className="flex items-center justify-center gap-8 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span>Licensed Contractors</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span>Free Estimates</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span>No Obligation</span>
          </div>
        </div>
      </Card>
    </div>
  );
};