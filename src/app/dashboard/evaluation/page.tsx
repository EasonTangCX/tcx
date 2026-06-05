'use client';

import { Award, Users, ArrowUpRight } from 'lucide-react';
import { mockEvaluations, mockSatisfaction } from '@/lib/mock-data';

export default function EvaluationPage() {
  const evaluation = mockEvaluations[0];
  const satisfaction = mockSatisfaction[0];

  return (
    <div className="space-y-6">
      {evaluation && (
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-pink-600" />
            <h2 className="font-semibold">绩效评估</h2>
          </div>

          <div className="text-center mb-8">
            <p className="text-sm text-slate-500">{evaluation.projectName}</p>
            <p className="text-5xl font-bold text-pink-600 my-2">{evaluation.totalScore}</p>
            <p className="text-sm text-slate-400">综合评分（满分100）</p>
          </div>

          <div className="space-y-3 mb-6">
            {evaluation.dimensions.map((dim, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">{dim.name}</span>
                  <span className="font-medium text-slate-800">{dim.score}/{dim.maxScore}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all"
                    style={{ width: `${(dim.score / dim.maxScore) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-green-500" /> 改造前后对比
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b">
                    <th className="text-left py-2 px-3">指标</th>
                    <th className="text-left py-2 px-3">改造前</th>
                    <th className="text-left py-2 px-3">改造后</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(evaluation.beforeData).map(key => (
                    <tr key={key} className="border-b">
                      <td className="py-2 px-3 text-slate-600">{key}</td>
                      <td className="py-2 px-3 text-red-600">{evaluation.beforeData[key]}</td>
                      <td className="py-2 px-3 text-green-600">{evaluation.afterData[key]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-500 mb-1">评估结论</p>
            <p className="text-sm text-slate-700">{evaluation.conclusion}</p>
            <p className="text-xs text-slate-400 mt-2">评估单位：{evaluation.evaluator} · {evaluation.createdAt}</p>
          </div>
        </div>
      )}

      {satisfaction && (
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold">居民满意度调查</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{satisfaction.surveyCount}</p>
              <p className="text-xs text-slate-500">调查户数</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{satisfaction.satisfactionRate}%</p>
              <p className="text-xs text-slate-500">综合满意度</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-purple-600">{satisfaction.detailScores.length}</p>
              <p className="text-xs text-slate-500">评价维度</p>
            </div>
          </div>

          <div className="space-y-3">
            {satisfaction.detailScores.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">{item.category}</span>
                  <span className="font-medium">{item.score}分</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                    style={{ width: `${item.score}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-500 mb-1">居民反馈摘要</p>
            <p className="text-sm text-slate-700">{satisfaction.feedbackSummary}</p>
            <p className="text-xs text-slate-400 mt-2">调查时间：{satisfaction.surveyedAt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
