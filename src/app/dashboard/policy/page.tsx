'use client';

import { useState, useEffect } from 'react';
import { Sparkles, BookOpen, Globe, Building2, Landmark } from 'lucide-react';
import FileUploadZone from '@/components/policy/file-upload-zone';
import ReferenceCard from '@/components/policy/reference-card';
import CaseCard from '@/components/policy/case-card';
import { getPolicyReferences, getCaseStudies, getPresetPolicies, uploadPolicyDocument, extractPolicy } from '@/lib/mock-api';
import { useRouter } from 'next/navigation';
import type { PolicyReference, CaseStudy, PolicyDocument } from '@/types';

export default function PolicyPage() {
  const router = useRouter();
  const [references, setReferences] = useState<PolicyReference[]>([]);
  const [cases, setCases] = useState<{ xinbei: CaseStudy[]; others: CaseStudy[] }>({ xinbei: [], others: [] });
  const [policies, setPolicies] = useState<string[]>([]);

  useEffect(() => {
    getPolicyReferences().then(r => setReferences(r.data));
    getCaseStudies().then(r => setCases(r.data));
    getPresetPolicies().then(r => setPolicies(r.data));
  }, []);

  const handleUpload = async (files: File[]): Promise<PolicyDocument[]> => {
    const results: PolicyDocument[] = [];
    for (const file of files) {
      const r = await uploadPolicyDocument(file);
      results.push(r.data);
    }
    return results;
  };

  const handleExtract = async (docId: number) => {
    await extractPolicy(docId);
    router.push('/dashboard/processing');
  };

  const govRefs = references.filter(r => r.category === 'government');
  const housingRefs = references.filter(r => r.category === 'housing');
  const districtGovRefs = references.filter(r => r.category === 'district_gov');
  const districtHousingRefs = references.filter(r => r.category === 'district_housing');

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <h2 className="font-semibold">政策AI萃取</h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          上传上级改造专项资金管理办法、民生住建政策、绩效申报文件，自动抓取战略关键词、约束条款、必设刚性指标
        </p>
        <FileUploadZone onUpload={handleUpload} onExtract={handleExtract} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {govRefs.length > 0 && (
          <ReferenceCard title="常州市人民政府"
            description="常州市政府门户网站，包含政策文件、民生实事、部门动态等"
            links={govRefs.map(r => ({ label: r.title, url: r.url }))} color="blue" />
        )}
        {housingRefs.length > 0 && (
          <ReferenceCard title="常州市住房和城乡建设局"
            description="包含老旧小区改造政策文件、资金管理办法、绩效申报指南等"
            links={housingRefs.map(r => ({ label: r.title, url: r.url }))} color="indigo" />
        )}
      </div>

      <ReferenceCard title="各区（县）人民政府网站"
        links={districtGovRefs.map(r => ({ label: r.title.replace('人民政府', ''), url: r.url }))} color="teal" />

      {districtHousingRefs.length > 0 && (
        <ReferenceCard title="各区住房和城乡建设局网站"
          links={districtHousingRefs.map(r => ({ label: r.title, url: r.url }))} color="amber" />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cases.xinbei.length > 0 && (
          <CaseCard title="新北区老旧小区改造典型案例" cases={cases.xinbei} color="green" showFeature />
        )}
        {cases.others.length > 0 && (
          <CaseCard title="常州市其他区典型案例" cases={cases.others} color="orange" />
        )}
      </div>

      <div className="border border-purple-200 bg-purple-50/50 rounded-xl p-6">
        <h3 className="font-semibold text-sm mb-3">常用政策文件参考（常州市）</h3>
        <div className="space-y-2 text-sm text-slate-700">
          {policies.map((p, i) => (
            <div key={i} className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-500" /><span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400 text-center">* 案例数据仅供参考，实际项目以审批文件为准</p>
    </div>
  );
}
