'use client';

import { Database, Download, Upload, FileText, Search } from 'lucide-react';
import { mockLogs, mockStats, mockProjects } from '@/lib/mock-data';

export default function DataPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: '项目总数', value: mockStats.totalProjects, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: '进行中项目', value: mockStats.activeProjects, color: 'text-green-600', bg: 'bg-green-50' },
          { label: '已完成项目', value: mockStats.completedProjects, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: '指标总数', value: mockStats.totalIndicators, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: '平均评分', value: mockStats.avgScore, color: 'text-pink-600', bg: 'bg-pink-50' },
        ].map((card, i) => (
          <div key={i} className={`${card.bg} rounded-xl p-4 border`}>
            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            <p className="text-xs text-slate-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Database className="w-5 h-5 text-teal-600" />
          <h2 className="font-semibold">数据管理</h2>
        </div>
        <div className="flex gap-3 mb-6">
          <button onClick={() => alert('Demo: 导出数据（模拟）')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-sm">
            <Download className="w-4 h-4" /> 批量导出
          </button>
          <button onClick={() => alert('Demo: 导入数据（模拟）')}
            className="inline-flex items-center gap-2 px-4 py-2 border border-teal-200 text-teal-700 rounded-lg hover:bg-teal-50 text-sm">
            <Upload className="w-4 h-4" /> 批量导入
          </button>
        </div>

        <h3 className="text-sm font-semibold text-slate-700 mb-3">项目数据</h3>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="text-left py-2 px-3">项目名称</th>
                <th className="text-left py-2 px-3">区域</th>
                <th className="text-left py-2 px-3">户数</th>
                <th className="text-left py-2 px-3">面积(万㎡)</th>
                <th className="text-left py-2 px-3">投资(万元)</th>
                <th className="text-left py-2 px-3">状态</th>
              </tr>
            </thead>
            <tbody>
              {mockProjects.map(p => (
                <tr key={p.id} className="border-b hover:bg-slate-50">
                  <td className="py-2 px-3 font-medium">{p.name}</td>
                  <td className="py-2 px-3">{p.district}</td>
                  <td className="py-2 px-3">{p.households.toLocaleString()}</td>
                  <td className="py-2 px-3">{p.areaSqm}</td>
                  <td className="py-2 px-3">{p.plannedInvestment.toLocaleString()}</td>
                  <td className="py-2 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${p.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                      {p.status === 'active' ? '进行中' : p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-slate-600" />
            <h2 className="font-semibold">操作日志</h2>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="搜索日志..."
              className="pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b">
                <th className="text-left py-2 px-3">用户</th>
                <th className="text-left py-2 px-3">模块</th>
                <th className="text-left py-2 px-3">操作</th>
                <th className="text-left py-2 px-3">详情</th>
                <th className="text-left py-2 px-3">IP地址</th>
                <th className="text-left py-2 px-3">时间</th>
              </tr>
            </thead>
            <tbody>
              {mockLogs.map(log => (
                <tr key={log.id} className="border-b hover:bg-slate-50">
                  <td className="py-2 px-3">{log.user}</td>
                  <td className="py-2 px-3">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 rounded">{log.module}</span>
                  </td>
                  <td className="py-2 px-3">{log.action}</td>
                  <td className="py-2 px-3 text-xs text-slate-500 max-w-[250px] truncate">{log.detail}</td>
                  <td className="py-2 px-3 font-mono text-xs text-slate-400">{log.ipAddress}</td>
                  <td className="py-2 px-3 text-xs text-slate-400">{log.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
