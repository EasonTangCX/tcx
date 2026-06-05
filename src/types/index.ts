// ============ 用户 ============
export type UserRole = 'admin' | 'operator' | 'viewer';

export interface User {
  id: number;
  username: string;
  role: UserRole;
  realName: string;
  department: string;
}

// ============ 政策文件 ============
export interface PolicyDocument {
  id: number;
  filename: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
}

export interface PolicyReference {
  id: number;
  title: string;
  description: string;
  url: string;
  category: 'government' | 'housing' | 'district_gov' | 'district_housing';
}

export interface CaseStudy {
  id: number;
  name: string;
  district: string;
  households: number;
  areaSqm: number;
  feature?: string;
}

// ============ 项目 ============
export type RenovationType = '基础类' | '完善类' | '提升类';
export type ProjectStatus = 'draft' | 'processing' | 'active' | 'completed';

export interface Project {
  id: number;
  name: string;
  district: string;
  address: string;
  households: number;
  areaSqm: number;
  renovationType: RenovationType;
  plannedInvestment: number;
  startDate: string;
  endDate: string;
  constructionUnit: string;
  description: string;
  status: ProjectStatus;
}

// ============ 绩效指标 ============
export type IndicatorType = '定量' | '定性';
export type CheckPeriod = '月度' | '季度' | '年度';
export type IndicatorStatus = '启用' | '停用';

export interface StrategicKeyword {
  keyword: string;
  weight: number;
  source: string;
}

export interface ConstraintClause {
  source: string;
  clause: string;
  impact: string;
}

export interface RigidIndicator {
  name: string;
  type: IndicatorType;
  target: string;
  weight: number;
  source: string;
}

export interface IndicatorSystem {
  id: number;
  projectId: number;
  name: string;
  version: number;
  status: 'draft' | 'generated' | 'published';
  keywords: StrategicKeyword[];
  constraints: ConstraintClause[];
  rigidIndicators: RigidIndicator[];
  indicators: PerformanceIndicator[];
}

export interface PerformanceIndicator {
  id: number;
  systemId: number;
  code: string;
  name: string;
  type: IndicatorType;
  targetValue: string;
  weight: number;
  dataSource: string;
  checkPeriod: CheckPeriod;
  status: IndicatorStatus;
  sortOrder: number;
}

// ============ 执行矫正 ============
export interface MonitoringRecord {
  id: number;
  projectId: number;
  indicatorName: string;
  plannedValue: string;
  actualValue: string;
  deviationRate: number;
  status: 'normal' | 'warning' | 'critical';
  recordedAt: string;
}

export interface CorrectionMeasure {
  id: number;
  monitoringId: number;
  indicatorName: string;
  measure: string;
  responsible: string;
  deadline: string;
  result: string;
  status: 'pending' | 'in_progress' | 'completed';
}

// ============ 效果鉴证 ============
export interface EvaluationReport {
  id: number;
  projectId: number;
  projectName: string;
  totalScore: number;
  dimensions: { name: string; score: number; maxScore: number }[];
  beforeData: Record<string, string>;
  afterData: Record<string, string>;
  conclusion: string;
  evaluator: string;
  createdAt: string;
}

export interface SatisfactionSurvey {
  id: number;
  projectId: number;
  projectName: string;
  surveyCount: number;
  satisfactionRate: number;
  detailScores: { category: string; score: number }[];
  feedbackSummary: string;
  surveyedAt: string;
}

// ============ 操作日志 ============
export interface OperationLog {
  id: number;
  user: string;
  module: string;
  action: string;
  detail: string;
  ipAddress: string;
  createdAt: string;
}

// ============ Tab 配置 ============
export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgClass: string;
  disabled: boolean;
}

// ============ 步骤配置 ============
export interface StepConfig {
  step: number;
  label: string;
  tabId: string;
}
