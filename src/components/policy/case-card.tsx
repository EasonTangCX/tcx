'use client';

import type { CaseStudy } from '@/types';

interface CaseCardProps {
  title: string;
  cases: CaseStudy[];
  color: 'green' | 'orange';
  showFeature?: boolean;
}

const colorMap: Record<string, string> = {
  green: 'border-green-200 bg-green-50/50',
  orange: 'border-orange-200 bg-orange-50/50',
};

export default function CaseCard({ title, cases, color, showFeature }: CaseCardProps) {
  return (
    <div className={`border rounded-xl p-6 ${colorMap[color]}`}>
      <h3 className="font-semibold text-sm mb-3">{title}</h3>
      <div className="space-y-3">
        {cases.map(c => (
          <div key={c.id} className="bg-white/60 rounded-lg p-3">
            <p className="text-sm font-medium text-slate-800">{c.name}</p>
            <p className="text-xs text-slate-500 mt-1">
              惠及居民 {c.households.toLocaleString()} 户，改造面积 {c.areaSqm} 万㎡
              {showFeature && c.feature && `，${c.feature}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
