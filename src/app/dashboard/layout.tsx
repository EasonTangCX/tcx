'use client';

import { RequireAuth } from '@/contexts/auth-context';
import Header from '@/components/dashboard/header';
import StepIndicator from '@/components/dashboard/step-indicator';
import TabNavigation from '@/components/dashboard/tab-navigation';
import { usePathname, useRouter } from 'next/navigation';
import { tabConfigs } from '@/lib/mock-data';

const tabToStep: Record<string, number> = {
  policy: 1, input: 2, processing: 3, result: 4,
  monitoring: 5, evaluation: 6, data: 6,
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentTab = pathname.split('/').pop() || 'policy';
  const currentStep = tabToStep[currentTab] || 1;

  const handleStepClick = (tabId: string) => {
    const tab = tabConfigs.find(t => t.id === tabId);
    if (tab && !tab.disabled) {
      router.push(`/dashboard/${tabId}`);
    }
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <StepIndicator currentStep={currentStep} onStepClick={handleStepClick} />
          <TabNavigation />
          <div className="mt-6 space-y-6">
            {children}
          </div>
        </main>
      </div>
    </RequireAuth>
  );
}
