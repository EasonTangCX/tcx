// Mock API 层 — 模拟后端 API 调用，所有函数返回 Promise 并带有模拟延迟
import {
  mockUsers, mockPolicyReferences, mockCases, presetPolicyFiles,
  mockProjects, mockIndicatorSystem, mockMonitoringRecords,
  mockCorrections, mockEvaluations, mockSatisfaction, mockLogs, mockStats,
} from './mock-data';
import type {
  User, PolicyDocument, PolicyReference, CaseStudy,
  Project, IndicatorSystem, PerformanceIndicator,
  MonitoringRecord, CorrectionMeasure,
  EvaluationReport, SatisfactionSurvey, OperationLog,
} from '@/types';

// ============ 工具 ============
function delay(ms: number = 500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function success<T>(data: T) {
  return { code: 0, message: 'success', data };
}

// ============ 认证 ============
export async function loginApi(username: string, password: string) {
  await delay(800);
  const user = mockUsers.find(u => u.username === username);
  if (!user || password !== '123456') {
    throw new Error('用户名或密码错误');
  }
  const token = btoa(JSON.stringify({ userId: user.id, username: user.username }));
  return success({ token, user });
}

// ============ 政策文件 ============
const uploadedFiles: PolicyDocument[] = [];

export async function getPolicyDocuments() {
  await delay(300);
  return success(uploadedFiles);
}

export async function uploadPolicyDocument(file: File) {
  await delay(1500);
  const doc: PolicyDocument = {
    id: Date.now(),
    filename: file.name,
    fileSize: file.size,
    mimeType: file.type,
    uploadedAt: new Date().toISOString(),
  };
  uploadedFiles.push(doc);
  return success(doc);
}

export async function deletePolicyDocument(id: number) {
  await delay(300);
  const idx = uploadedFiles.findIndex(f => f.id === id);
  if (idx >= 0) uploadedFiles.splice(idx, 1);
  return success(null);
}

export async function extractPolicy(id: number) {
  await delay(2500);
  return success({
    keywords: mockIndicatorSystem.keywords,
    constraints: mockIndicatorSystem.constraints,
    rigidIndicators: mockIndicatorSystem.rigidIndicators,
  });
}

export async function getPolicyReferences() {
  await delay(200);
  return success(mockPolicyReferences);
}

export async function getCaseStudies() {
  await delay(200);
  return success({
    xinbei: mockCases.filter(c => c.district === '新北区'),
    others: mockCases.filter(c => c.district !== '新北区'),
  });
}

export async function getPresetPolicies() {
  await delay(200);
  return success(presetPolicyFiles);
}

// ============ 项目 ============
export async function getProjects(params?: { page?: number; pageSize?: number; district?: string }) {
  await delay(400);
  const page = params?.page || 1;
  const pageSize = params?.pageSize || 20;
  let list = [...mockProjects];
  if (params?.district) {
    list = list.filter(p => p.district === params.district);
  }
  return success({ list, total: list.length, page, pageSize });
}

export async function getProject(id: number) {
  await delay(300);
  const project = mockProjects.find(p => p.id === id);
  if (!project) throw new Error('项目不存在');
  return success(project);
}

export async function createProject(data: Partial<Project>) {
  await delay(500);
  const newProject: Project = {
    id: Date.now(),
    name: data.name || '',
    district: data.district || '',
    address: data.address || '',
    households: data.households || 0,
    areaSqm: data.areaSqm || 0,
    renovationType: data.renovationType || '基础类',
    plannedInvestment: data.plannedInvestment || 0,
    startDate: data.startDate || '',
    endDate: data.endDate || '',
    constructionUnit: data.constructionUnit || '',
    description: data.description || '',
    status: 'draft',
  };
  mockProjects.push(newProject);
  return success(newProject);
}

// ============ 智能生成 ============
export async function generateIndicators(projectId: number) {
  await delay(1000);
  await delay(1500);
  await delay(800);
  return success(mockIndicatorSystem);
}

export async function getKeywords(projectId: number) {
  await delay(300);
  return success(mockIndicatorSystem.keywords);
}

export async function getConstraints(projectId: number) {
  await delay(300);
  return success(mockIndicatorSystem.constraints);
}

export async function getRigidIndicators(projectId: number) {
  await delay(300);
  return success(mockIndicatorSystem.rigidIndicators);
}

// ============ 指标体系 ============
export async function getIndicatorSystem(systemId: number) {
  await delay(400);
  return success({ ...mockIndicatorSystem, id: systemId });
}

export async function publishIndicatorSystem(systemId: number) {
  await delay(500);
  return success({ ...mockIndicatorSystem, status: 'published' as const });
}

// ============ 执行矫正 ============
export async function getMonitoringRecords(projectId: number) {
  await delay(400);
  return success(mockMonitoringRecords.filter(r => r.projectId === projectId));
}

export async function addMonitoringRecord(data: Partial<MonitoringRecord>) {
  await delay(500);
  const record: MonitoringRecord = {
    id: Date.now(),
    projectId: data.projectId || 1,
    indicatorName: data.indicatorName || '',
    plannedValue: data.plannedValue || '',
    actualValue: data.actualValue || '',
    deviationRate: data.deviationRate || 0,
    status: data.status || 'normal',
    recordedAt: new Date().toISOString(),
  };
  mockMonitoringRecords.push(record);
  return success(record);
}

export async function getCorrections(projectId: number) {
  await delay(400);
  return success(mockCorrections);
}

export async function createCorrection(data: Partial<CorrectionMeasure>) {
  await delay(500);
  const measure: CorrectionMeasure = {
    id: Date.now(),
    monitoringId: data.monitoringId || 0,
    indicatorName: data.indicatorName || '',
    measure: data.measure || '',
    responsible: data.responsible || '',
    deadline: data.deadline || '',
    result: '',
    status: 'pending',
  };
  mockCorrections.push(measure);
  return success(measure);
}

// ============ 效果鉴证 ============
export async function getEvaluations(projectId: number) {
  await delay(400);
  return success(mockEvaluations.filter(e => e.projectId === projectId));
}

export async function getSatisfaction(projectId: number) {
  await delay(400);
  return success(mockSatisfaction.filter(s => s.projectId === projectId));
}

// ============ 数据管理 ============
export async function getOperationLogs(params?: { page?: number; pageSize?: number }) {
  await delay(400);
  const page = params?.page || 1;
  const pageSize = params?.pageSize || 20;
  return success({ list: mockLogs, total: mockLogs.length, page, pageSize });
}

export async function getStats() {
  await delay(300);
  return success(mockStats);
}

export async function exportData(format: 'excel' | 'pdf') {
  await delay(1500);
  return success({ message: `${format.toUpperCase()} 导出成功` });
}

export async function importData(file: File) {
  await delay(2000);
  return success({ imported: 25, message: '成功导入 25 条数据' });
}
