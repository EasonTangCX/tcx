'use client';

import { ExternalLink } from 'lucide-react';

interface ReferenceCardProps {
  title: string;
  description?: string;
  links: Array<{ label: string; url: string }>;
  color: 'blue' | 'indigo' | 'teal' | 'amber' | 'green' | 'orange' | 'purple';
}

const colorMap: Record<string, string> = {
  blue: 'border-blue-200 bg-blue-50/50',
  indigo: 'border-indigo-200 bg-indigo-50/50',
  teal: 'border-teal-200 bg-teal-50/50',
  amber: 'border-amber-200 bg-amber-50/50',
  green: 'border-green-200 bg-green-50/50',
  orange: 'border-orange-200 bg-orange-50/50',
  purple: 'border-purple-200 bg-purple-50/50',
};

const linkColorMap: Record<string, string> = {
  blue: 'text-blue-600 hover:text-blue-800',
  indigo: 'text-indigo-600 hover:text-indigo-800',
  teal: 'text-teal-600 hover:text-teal-800',
  amber: 'text-amber-600 hover:text-amber-800',
  green: 'text-green-600 hover:text-green-800',
  orange: 'text-orange-600 hover:text-orange-800',
  purple: 'text-purple-600 hover:text-purple-800',
};

export default function ReferenceCard({ title, description, links, color }: ReferenceCardProps) {
  return (
    <div className={`border rounded-xl p-6 ${colorMap[color]}`}>
      <h3 className="font-semibold text-sm mb-3">{title}</h3>
      {description && <p className="text-sm text-slate-600 mb-3">{description}</p>}
      <div className={`grid ${links.length > 4 ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
        {links.map((link, i) => (
          <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
            className={`text-sm flex items-center gap-1 ${linkColorMap[color]} hover:underline`}>
            <ExternalLink className="w-3 h-3" />{link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
