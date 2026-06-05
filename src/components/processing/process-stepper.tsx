'use client';

import { CheckCircle2, Loader2, Circle } from 'lucide-react';

interface ProcessStep {
  label: string;
  status: 'waiting' | 'processing' | 'done';
}

interface ProcessStepperProps {
  steps: ProcessStep[];
}

export default function ProcessStepper({ steps }: ProcessStepperProps) {
  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3">
          {step.status === 'done' ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : step.status === 'processing' ? (
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
          ) : (
            <Circle className="w-5 h-5 text-slate-300" />
          )}
          <span className={`text-sm ${
            step.status === 'done' ? 'text-green-700' :
            step.status === 'processing' ? 'text-blue-700 font-medium' :
            'text-slate-400'
          }`}>{step.label}</span>
        </div>
      ))}
    </div>
  );
}
