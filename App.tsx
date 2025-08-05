import React, { useState, useEffect } from 'react';
import { StepIndicator } from './components/StepIndicator';
import { WhatsAppButton } from './components/WhatsAppButton';
import { EstimatePreview } from './components/EstimatePreview';
import { ApartmentBasicsStep } from './components/steps/ApartmentBasicsStep';
import { QualityPreferencesStep } from './components/steps/QualityPreferencesStep';
import { FinishesStep } from './components/steps/FinishesStep';
import { RoomsToRenovateStep } from './components/steps/RoomsToRenovateStep';
import { SystemsStep } from './components/steps/SystemsStep';
import { DoorsStep } from './components/steps/DoorsStep';
import { KitchenStep } from './components/steps/KitchenStep';
import { SummaryContactStep } from './components/steps/SummaryContactStep';
import { Button } from './components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface RenovationData {
  // Step 1: Apartment Basics
  apartmentSize: number;
  ceilingHeight: number;
  bathrooms: number;
  kitchens: number;
  rooms: number;
  siteAccessibility: string;

  // Step 2: Quality Preferences
  qualityTier: 'high' | 'medium' | 'low';

  // Step 3: Finishes & Surfaces
  finishes: {
    paint: { selected: boolean; qualityTier?: string };
    flooring: { selected: boolean; type: string; qualityTier?: string };
    gypsumBoard: { selected: boolean; qualityTier?: string };
  };

  // Step 4: Rooms to Renovate
  selectedRooms: Record<string, { selected: boolean; scope: string }>;

  // Step 5: Systems
  electrical: {
    fullRewiring: boolean;
    newOutlets: number;
    panelUpgrade: boolean;
  };
  plumbing: {
    kitchenPoints: number;
    bathroomPoints: number;
    waterHeaterType: string;
  };
  hvac: {
    type: string;
  };
  structural: {
    changes: string;
    wallLength: number;
  };
  alternativePower: {
    solarPanels: { selected: boolean; kWp: number };
    lithiumBattery: { selected: boolean; kWh: number };
    backupPower: boolean;
  };

  // Step 6: Doors
  interiorDoors: number;
  exteriorDoors: number;
  doorMaterial: string;
  doorRating: string;

  // Step 7: Kitchen
  kitchen: {
    renovate: boolean;
    scope: string;
    cabinetMaterial: string;
    countertopType: string;
    sizeOption: 'manual' | 'auto';
    manualSize: number;
  };

  // Step 8: Contact & Summary
  contact: {
    name: string;
    phone: string;
    contactMethod: 'phone' | 'whatsapp';
    consent: boolean;
  };
}

const initialData: RenovationData = {
  apartmentSize: 100,
  ceilingHeight: 2.8,
  bathrooms: 1,
  kitchens: 1,
  rooms: 3,
  siteAccessibility: 'elevator',
  qualityTier: 'medium',
  finishes: {
    paint: { selected: false },
    flooring: { selected: false, type: 'ceramic' },
    gypsumBoard: { selected: false },
  },
  selectedRooms: {
    'Living Room': { selected: false, scope: 'full' },
    'Bedrooms': { selected: false, scope: 'full' },
    'Bathrooms': { selected: false, scope: 'full' },
    'Kitchen': { selected: false, scope: 'full' },
    'Hallways': { selected: false, scope: 'full' },
    'Balcony': { selected: false, scope: 'full' },
  },
  electrical: {
    fullRewiring: false,
    newOutlets: 0,
    panelUpgrade: false,
  },
  plumbing: {
    kitchenPoints: 0,
    bathroomPoints: 0,
    waterHeaterType: 'electric',
  },
  hvac: {
    type: 'split',
  },
  structural: {
    changes: 'no',
    wallLength: 0,
  },
  alternativePower: {
    solarPanels: { selected: false, kWp: 5 },
    lithiumBattery: { selected: false, kWh: 10 },
    backupPower: false,
  },
  interiorDoors: 0,
  exteriorDoors: 0,
  doorMaterial: 'standard',
  doorRating: 'standard',
  kitchen: {
    renovate: false,
    scope: 'full',
    cabinetMaterial: 'laminate',
    countertopType: 'laminate',
    sizeOption: 'auto',
    manualSize: 0,
  },
  contact: {
    name: '',
    phone: '',
    contactMethod: 'phone',
    consent: false,
  },
};

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<RenovationData>(initialData);
  const [estimatedTotal, setEstimatedTotal] = useState(0);

  const totalSteps = 8;

  const updateData = (newData: Partial<RenovationData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  // Calculate estimated total whenever data changes
  useEffect(() => {
    const calculateTotal = () => {
      let total = 0;
      
      // Quality multipliers
      const qualityMultiplier = data.qualityTier === 'high' ? 1 : data.qualityTier === 'medium' ? 0.8 : 0.7;
      
      // Base renovation cost per m²
      const baseRatePerSqm = 500; // $500 per m²
      total += data.apartmentSize * baseRatePerSqm * qualityMultiplier;
      
      // Room-specific costs
      Object.entries(data.selectedRooms).forEach(([room, config]) => {
        if (config.selected) {
          const roomCost = room === 'Kitchen' ? 8000 : room === 'Bathrooms' ? 6000 : 2000;
          const scopeMultiplier = config.scope === 'full' ? 1 : config.scope === 'partial' ? 0.6 : 0.3;
          total += roomCost * scopeMultiplier * qualityMultiplier;
        }
      });
      
      // Finishes
      if (data.finishes.paint.selected) total += data.apartmentSize * 15 * qualityMultiplier;
      if (data.finishes.flooring.selected) {
        const flooringRate = data.finishes.flooring.type === 'ceramic' ? 40 : 60;
        total += data.apartmentSize * flooringRate * qualityMultiplier;
      }
      if (data.finishes.gypsumBoard.selected) total += data.apartmentSize * 25 * qualityMultiplier;
      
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
      
      // Structural changes
      if (data.structural.changes !== 'no') {
        total += data.structural.wallLength * 200 * qualityMultiplier;
      }
      
      // Alternative power
      if (data.alternativePower.solarPanels.selected) {
        total += data.alternativePower.solarPanels.kWp * 1500;
      }
      if (data.alternativePower.lithiumBattery.selected) {
        total += data.alternativePower.lithiumBattery.kWh * 800;
      }
      if (data.alternativePower.backupPower) total += 3000;
      
      // Doors
      total += data.interiorDoors * 800 * qualityMultiplier;
      total += data.exteriorDoors * 1300 * qualityMultiplier;
      
      // Kitchen renovation
      if (data.kitchen.renovate) {
        const kitchenBase = data.kitchen.scope === 'full' ? 15000 : data.kitchen.scope === 'partial' ? 8000 : 3000;
        total += kitchenBase * qualityMultiplier;
        
        // Kitchen size factor
        const kitchenSize = data.kitchen.sizeOption === 'manual' ? data.kitchen.manualSize : data.apartmentSize * 0.1;
        total += kitchenSize * 200 * qualityMultiplier; // Additional cost per m² of kitchen
      }
      
      return Math.round(total);
    };
    
    setEstimatedTotal(calculateTotal());
  }, [data]);

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ApartmentBasicsStep data={data} updateData={updateData} />;
      case 2:
        return <QualityPreferencesStep data={data} updateData={updateData} />;
      case 3:
        return <FinishesStep data={data} updateData={updateData} />;
      case 4:
        return <RoomsToRenovateStep data={data} updateData={updateData} />;
      case 5:
        return <SystemsStep data={data} updateData={updateData} />;
      case 6:
        return <DoorsStep data={data} updateData={updateData} />;
      case 7:
        return <KitchenStep data={data} updateData={updateData} />;
      case 8:
        return <SummaryContactStep data={data} updateData={updateData} estimatedTotal={estimatedTotal} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Progress and Estimate */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-medium text-gray-900">Renovation Cost Estimator</h1>
            <EstimatePreview total={estimatedTotal} />
          </div>
          <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          
          <span className="text-sm text-gray-500">
            Step {currentStep} of {totalSteps}
          </span>
          
          <Button
            onClick={nextStep}
            disabled={currentStep === totalSteps}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
          >
            {currentStep === totalSteps ? 'Complete' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* WhatsApp Chat Button */}
      <WhatsAppButton />
    </div>
  );
}