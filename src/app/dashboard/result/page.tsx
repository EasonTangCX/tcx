'use client';

import { useState } from 'react';
import { FileSpreadsheet, Download, Printer, CheckCircle2 } from 'lucide-react';
import { mockIndicatorSystem } from '@/lib/mock-data';

export default function ResultPage() {
  const [published, setPublished] = useState(false);
  const { indicators } = mockIndicatorSystem;

  const handleExport = (format: string) => {
    alert(`Demo: 导出 ${format.toUpperCase()} 报表（模拟）`);
  };

  const handlePublish = () => {
    setPublished(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-green-600" />
            <h2 className="font-semibold">结果输出</h2>
          </div>
          {published && (
            <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">已发布</span>
          )}
        </div>
        <p className="text-sm text-slate-500 mb-4">
          {mockIndicatorSystem.name} · V{mockIndicatorSystem.version}
        </p>

        <div className="flex gap-2 mb-6">
          <button onClick={() => handleExport('excel')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-green-200 text-green-700 rounded-md hover:bg-green-50">
            <Download className="w-4 h-4" /> 导出Excel
          </button>
          <button onClick={() => handleExport('pdf')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 text-slate-700 rounded-md hover:bg-slate-50">
            <Printer className="w-4 h-4" /> 打印
          </button>
          {!published && (
            <button onClick={handlePublish}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700">
              <CheckCircle2 className="w-4 h-4" /> 确认发布
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="text-left py-3 px-3 font-medium text-slate-600">编号</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">指标名称</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">类型</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">目标值</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">权重</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">数据来源</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">考核周期</th>
                <th className="text-left py-3 px-3 font-medium text-slate-600">状态</th>
              </tr>
            </thead>
            <tbody>
              {indicators.map((ind, i) => (
                <tr key={ind.id} className={`border-b hover:bg-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                  <td className="py-2.5 px-3 font-mono text-xs">{ind.code}</td>
                  <td className="py-2.5 px-3 font-medium">{ind.name}</td>
                  <td className="py-2.5 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${ind.type === '定量' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{ind.type}</span>
                  </td>
                  <td className="py-2.5 px-3">{ind.targetValue}</td>
                  <td className="py-2.5 px-3">{ind.weight}%</td>
                  <td className="py-2.5 px-3 text-xs text-slate-500">{ind.dataSource}</td>
                  <td className="py-2.5 px-3">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{ind.checkPeriod}</span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${ind.status === '启用' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{ind.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
