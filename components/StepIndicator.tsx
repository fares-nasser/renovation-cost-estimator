import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const stepTitles = [
  'Apartment Basics',
  'Quality Preferences',
  'Finishes & Surfaces',
  'Rooms to Renovate',
  'Systems',
  'Doors',
  'Kitchen',
  'Summary & Contact',
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-green-600 h-2 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step Indicators - Desktop */}
      <div className="hidden md:flex justify-between items-center">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <div key={stepNumber} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-200 ${
                  isCompleted
                    ? 'bg-green-600 text-white'
                    : isCurrent
                    ? 'bg-green-600 text-white ring-4 ring-green-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  stepNumber
                )}
              </div>
              <span className={`text-xs mt-2 text-center max-w-20 ${
                isCurrent ? 'text-green-600 font-medium' : 'text-gray-500'
              }`}>
                {stepTitles[index]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Current Step Title - Mobile */}
      <div className="md:hidden text-center">
        <h2 className="text-lg font-medium text-gray-900">{stepTitles[currentStep - 1]}</h2>
        <p className="text-sm text-gray-500 mt-1">Step {currentStep} of {totalSteps}</p>
      </div>
    </div>
  );
};