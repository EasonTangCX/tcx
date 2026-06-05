'use client';

import { useState } from 'react';
import { Brain, ArrowRight, Sparkles, AlertTriangle, Target, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProcessStepper from '@/components/processing/process-stepper';
import { mockIndicatorSystem } from '@/lib/mock-data';

const aiSteps = [
  { label: '分析政策文件，提取战略关键词', status: 'waiting' as const },
  { label: '匹配约束条款，解析合规性要求', status: 'waiting' as const },
  { label: '识别必设刚性指标，关联项目特征', status: 'waiting' as const },
  { label: '生成绩效指标体系，完成校验优化', status: 'waiting' as const },
];

export default function ProcessingPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<'idle' | 'processing' | 'done'>('idle');
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<typeof mockIndicatorSystem | null>(null);

  const steps = aiSteps.map((s, i) => {
    if (phase === 'idle') return s;
    if (i < currentStep) return { ...s, status: 'done' as const };
    if (i === currentStep && phase === 'processing') return { ...s, status: 'processing' as const };
    return s;
  });

  const startProcessing = async () => {
    setPhase('processing');
    for (let i = 0; i < aiSteps.length; i++) {
      setCurrentStep(i);
      await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));
    }
    setPhase('done');
    setResult(mockIndicatorSystem);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="w-5 h-5 text-cyan-600" />
          <h2 className="font-semibold">智能生成</h2>
        </div>
        <p className="text-sm text-slate-500 mb-6">
          基于已上传的政策文件和项目数据，利用 AI 智能分析并生成绩效指标体系
        </p>

        {phase === 'idle' && (
          <div className="text-center py-8">
            <Brain className="w-16 h-16 mx-auto text-cyan-300 mb-4" />
            <p className="text-slate-600 mb-4">点击下方按钮启动 AI 智能分析</p>
            <button onClick={startProcessing}
              className="px-6 py-2.5 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors">
              开始智能生成
            </button>
          </div>
        )}

        {phase === 'processing' && (
          <div className="py-6 px-8">
            <ProcessStepper steps={steps} />
          </div>
        )}

        {phase === 'done' && result && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="text-sm text-green-700 font-medium">AI 智能分析完成，绩效指标体系已生成</span>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-500" /> 战略关键词
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((k, i) => (
                  <span key={i} className="px-3 py-1 bg-cyan-50 text-cyan-700 text-xs rounded-full border border-cyan-200">
                    {k.keyword} <span className="text-cyan-400">({(k.weight * 100).toFixed(0)}%)</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> 约束条款
              </h3>
              <div className="space-y-2">
                {result.constraints.map((c, i) => (
                  <div key={i} className="bg-amber-50 border border-amber-100 rounded-lg p-3">
                    <p className="text-xs text-amber-800 font-medium">{c.source}</p>
                    <p className="text-sm text-slate-700 mt-1">{c.clause}</p>
                    <span className="text-xs text-amber-600 mt-1 inline-block">→ {c.impact}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-500" /> 必设刚性指标
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-3 font-medium text-slate-600">指标名称</th>
                      <th className="text-left py-2 px-3 font-medium text-slate-600">类型</th>
                      <th className="text-left py-2 px-3 font-medium text-slate-600">目标值</th>
                      <th className="text-left py-2 px-3 font-medium text-slate-600">权重</th>
                      <th className="text-left py-2 px-3 font-medium text-slate-600">来源</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rigidIndicators.map((ind, i) => (
                      <tr key={i} className="border-b hover:bg-slate-50">
                        <td className="py-2 px-3">{ind.name}</td>
                        <td className="py-2 px-3">
                          <span className={`text-xs px-2 py-0.5 rounded ${ind.type === '定量' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{ind.type}</span>
                        </td>
                        <td className="py-2 px-3">{ind.target}</td>
                        <td className="py-2 px-3">{ind.weight}%</td>
                        <td className="py-2 px-3 text-xs text-slate-400 max-w-[200px] truncate">{ind.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <button onClick={() => router.push('/dashboard/result')}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                查看结果报表 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
