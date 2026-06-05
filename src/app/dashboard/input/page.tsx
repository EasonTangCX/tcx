'use client';

import { useState } from 'react';
import { CloudUpload, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { mockProjects } from '@/lib/mock-data';
import type { RenovationType } from '@/types';

const districts = ['天宁区', '钟楼区', '新北区', '武进区', '金坛区', '溧阳市', '经开区'];
const renovationTypes: RenovationType[] = ['基础类', '完善类', '提升类'];

export default function InputPage() {
  const router = useRouter();
  const demoProject = mockProjects[0];
  const [formData, setFormData] = useState({
    name: demoProject.name,
    district: demoProject.district,
    address: demoProject.address,
    households: demoProject.households,
    areaSqm: demoProject.areaSqm,
    renovationType: demoProject.renovationType,
    plannedInvestment: demoProject.plannedInvestment,
    startDate: demoProject.startDate,
    endDate: demoProject.endDate,
    constructionUnit: demoProject.constructionUnit,
    description: demoProject.description,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleGoGenerate = () => {
    router.push('/dashboard/processing');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <CloudUpload className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold">项目录入</h2>
        </div>
        <p className="text-sm text-slate-500 mb-6">录入老旧小区改造项目基本信息，为后续 AI 智能生成绩效指标提供基础数据</p>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">项目录入成功</h3>
            <p className="text-sm text-slate-500 mb-4">项目 &quot;{formData.name}&quot; 已保存，可以进入智能生成阶段</p>
            <button onClick={handleGoGenerate}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors">
              进入智能生成 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">项目名称 *</label>
              <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">所属区域 *</label>
              <select value={formData.district} onChange={e => handleChange('district', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                <option value="">请选择区域</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">改造类型 *</label>
              <select value={formData.renovationType} onChange={e => handleChange('renovationType', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                {renovationTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">改造户数</label>
              <input type="number" value={formData.households} onChange={e => handleChange('households', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">改造面积（万㎡）</label>
              <input type="number" step="0.1" value={formData.areaSqm} onChange={e => handleChange('areaSqm', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">计划投资（万元）</label>
              <input type="number" value={formData.plannedInvestment} onChange={e => handleChange('plannedInvestment', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">建设单位</label>
              <input type="text" value={formData.constructionUnit} onChange={e => handleChange('constructionUnit', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">开工日期</label>
              <input type="date" value={formData.startDate} onChange={e => handleChange('startDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">竣工日期</label>
              <input type="date" value={formData.endDate} onChange={e => handleChange('endDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">详细地址</label>
              <input type="text" value={formData.address} onChange={e => handleChange('address', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">项目描述</label>
              <textarea rows={3} value={formData.description} onChange={e => handleChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="md:col-span-2">
              <button type="submit"
                className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                提交项目并生成
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
