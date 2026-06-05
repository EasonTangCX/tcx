'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tabConfigs } from '@/lib/mock-data';
import { BookOpen, CloudUpload, Brain, FileSpreadsheet, TrendingUp, Award, Database } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

const iconMap: Record<string, React.ComponentType<any>> = {
  'book-open': BookOpen,
  'cloud-upload': CloudUpload,
  'brain': Brain,
  'file-spreadsheet': FileSpreadsheet,
  'trending-up': TrendingUp,
  'award': Award,
  'database': Database,
};

export default function TabNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const currentTab = pathname.split('/').pop() || 'policy';

  const handleTabChange = (value: string) => {
    router.push(`/dashboard/${value}`);
  };

  return (
    <Tabs value={currentTab} onValueChange={handleTabChange} className="flex flex-col gap-2">
      <TabsList className="grid w-full grid-cols-7 p-1 rounded-lg h-9">
        {tabConfigs.map(tab => {
          const Icon = iconMap[tab.icon];
          return (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              disabled={tab.disabled}
              className={`gap-1 text-xs data-[state=active]:text-white ${tab.bgClass}`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span className="hidden sm:inline">{tab.label}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
