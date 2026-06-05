'use client';

import { ChevronRight } from 'lucide-react';
import { stepConfigs } from '@/lib/mock-data';

interface StepIndicatorProps {
  currentStep: number;
  onStepClick?: (tabId: string) => void;
}

export default function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  return (
    <div className="mb-6 bg-slate-50 rounded-lg p-3 border border-slate-200">
      <div className="flex items-center justify-center gap-1 text-xs flex-wrap">
        {stepConfigs.map((step, index) => (
          <div key={step.step} className="flex items-center gap-1">
            <span
              onClick={() => onStepClick?.(step.tabId)}
              className={`flex items-center gap-1 px-2 py-1 rounded-full transition-all cursor-pointer ${
                currentStep >= step.step
                  ? 'bg-purple-600 text-white shadow-md scale-105'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <span className="w-5 h-5 rounded-full text-xs flex items-center justify-center font-medium bg-white/20">
                {step.step}
              </span>
              <span className="hidden md:inline">{step.label}</span>
            </span>
            {index < stepConfigs.length - 1 && (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
