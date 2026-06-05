'use client';

import { TrendingUp, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { mockMonitoringRecords, mockCorrections } from '@/lib/mock-data';

const statusConfig: Record<string, { label: string; className: string }> = {
  normal: { label: '正常', className: 'bg-green-100 text-green-700' },
  warning: { label: '偏差', className: 'bg-amber-100 text-amber-700' },
  critical: { label: '严重', className: 'bg-red-100 text-red-700' },
};

const correctionStatusConfig: Record<string, { label: string; icon: React.ComponentType<any>; className: string }> = {
  pending: { label: '待处理', icon: Clock, className: 'bg-amber-100 text-amber-700' },
  in_progress: { label: '进行中', icon: TrendingUp, className: 'bg-blue-100 text-blue-700' },
  completed: { label: '已完成', icon: CheckCircle2, className: 'bg-green-100 text-green-700' },
};

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '总指标数', value: mockMonitoringRecords.length, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: '正常指标', value: mockMonitoringRecords.filter(r => r.status === 'normal').length, color: 'text-green-600', bg: 'bg-green-50' },
          { label: '偏差指标', value: mockMonitoringRecords.filter(r => r.status === 'warning').length, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: '矫正措施', value: mockCorrections.length, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((card, i) => (
          <div key={i} className={`${card.bg} rounded-xl p-4 border`}>
            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            <p className="text-xs text-slate-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-orange-600" />
          <h2 className="font-semibold">运行监控</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="text-left py-3 px-3">指标名称</th>
                <th className="text-left py-3 px-3">计划值</th>
                <th className="text-left py-3 px-3">实际值</th>
                <th className="text-left py-3 px-3">偏差率</th>
                <th className="text-left py-3 px-3">状态</th>
                <th className="text-left py-3 px-3">记录时间</th>
              </tr>
            </thead>
            <tbody>
              {mockMonitoringRecords.map(r => {
                const status = statusConfig[r.status];
                return (
                  <tr key={r.id} className="border-b hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-medium">{r.indicatorName}</td>
                    <td className="py-2.5 px-3">{r.plannedValue}</td>
                    <td className="py-2.5 px-3">{r.actualValue}</td>
                    <td className="py-2.5 px-3">
                      <span className={r.deviationRate < 0 ? 'text-red-600' : 'text-green-600'}>{r.deviationRate}%</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${status.className}`}>{status.label}</span>
                    </td>
                    <td className="py-2.5 px-3 text-xs text-slate-400">{r.recordedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="font-semibold">矫正措施</h2>
        </div>
        <div className="space-y-3">
          {mockCorrections.map(c => {
            const cs = correctionStatusConfig[c.status];
            const Icon = cs.icon;
            return (
              <div key={c.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-sm font-medium text-slate-800">{c.indicatorName}</span>
                    <span className={`ml-2 text-xs px-2 py-0.5 rounded ${cs.className}`}>
                      <Icon className="w-3 h-3 inline mr-1" />{cs.label}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">截止: {c.deadline}</span>
                </div>
                <p className="text-sm text-slate-600 mb-2">{c.measure}</p>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span>责任人: {c.responsible}</span>
                  {c.result && <span>结果: {c.result}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
