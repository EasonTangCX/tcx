// 模拟数据 - 所有 Demo 数据集中管理
import type {
  User, PolicyReference, CaseStudy,
  Project, IndicatorSystem, PerformanceIndicator,
  MonitoringRecord, CorrectionMeasure,
  EvaluationReport, SatisfactionSurvey, OperationLog,
  TabConfig, StepConfig,
} from '@/types';

// ==================== 用户 ====================
export const mockUsers: User[] = [
  { id: 1, username: 'admin', role: 'admin', realName: '系统管理员', department: '信息中心' },
  { id: 2, username: 'operator', role: 'operator', realName: '张建国', department: '常州市住建局' },
  { id: 3, username: 'viewer', role: 'viewer', realName: '李审查', department: '绩效评估科' },
];

// ==================== 政策参考链接 ====================
export const mockPolicyReferences: PolicyReference[] = [
  { id: 1, title: '常州市人民政府', description: '常州市政府门户网站，包含政策文件、民生实事、部门动态等', url: 'https://www.changzhou.gov.cn/', category: 'government' },
  { id: 2, title: '常州市住房和城乡建设局', description: '包含老旧小区改造政策文件、资金管理办法、绩效申报指南等', url: 'https://zjj.changzhou.gov.cn/', category: 'housing' },
  { id: 3, title: '天宁区人民政府', description: '', url: 'https://www.cztn.gov.cn/', category: 'district_gov' },
  { id: 4, title: '钟楼区人民政府', description: '', url: 'https://www.zl.gov.cn/', category: 'district_gov' },
  { id: 5, title: '新北区人民政府', description: '', url: 'https://www.czxd.com/', category: 'district_gov' },
  { id: 6, title: '武进区人民政府', description: '', url: 'https://www.wj.gov.cn/', category: 'district_gov' },
  { id: 7, title: '金坛区人民政府', description: '', url: 'https://www.jt.gov.cn/', category: 'district_gov' },
  { id: 8, title: '溧阳市人民政府', description: '', url: 'https://www.liyang.gov.cn/', category: 'district_gov' },
  { id: 9, title: '经开区', description: '', url: 'https://www.cetdz.com/', category: 'district_gov' },
  { id: 10, title: '天宁区住建局', description: '', url: 'https://www.cztn.gov.cn/col/col1238/index.html', category: 'district_housing' },
  { id: 11, title: '钟楼区住建局', description: '', url: 'https://www.zl.gov.cn/col/col1237/index.html', category: 'district_housing' },
  { id: 12, title: '新北区住建局', description: '', url: 'https://www.czxd.com/col/col1249/index.html', category: 'district_housing' },
  { id: 13, title: '武进区住建局', description: '', url: 'https://www.wj.gov.cn/col/col1252/index.html', category: 'district_housing' },
  { id: 14, title: '金坛区住建局', description: '', url: 'https://www.jt.gov.cn/col/col1240/index.html', category: 'district_housing' },
  { id: 15, title: '溧阳市住建局', description: '', url: 'https://www.liyang.gov.cn/col/col1251/index.html', category: 'district_housing' },
];

// ==================== 典型案例 ====================
export const mockCases: CaseStudy[] = [
  { id: 1, name: '银河湾第一城改造工程', district: '新北区', households: 1286, areaSqm: 8.5, feature: '获评市级优秀项目' },
  { id: 2, name: '府翰苑小区改造工程', district: '新北区', households: 856, areaSqm: 5.2, feature: '含适老化改造专项' },
  { id: 3, name: '飞龙新苑改造工程', district: '新北区', households: 2100, areaSqm: 12.8, feature: '雨污分流全覆盖' },
  { id: 4, name: '金色新城北区改造工程', district: '新北区', households: 680, areaSqm: 4.6, feature: '安防消防专项改造' },
  { id: 5, name: '天宁区 - 丽华新村改造', district: '天宁区', households: 872, areaSqm: 5.1 },
  { id: 6, name: '钟楼区 - 清潭新村改造', district: '钟楼区', households: 1450, areaSqm: 8.9 },
  { id: 7, name: '武进区 - 湖塘花园新城改造', district: '武进区', households: 3200, areaSqm: 18.5 },
  { id: 8, name: '经开区 - 戚厂工房改造', district: '经开区', households: 560, areaSqm: 3.2 },
];

// ==================== 预设政策文件 ====================
export const presetPolicyFiles = [
  '《住房城乡建设领域民生实事项目绩效管理指引》',
  '《城市更新行动专项资金使用细则》',
  '《常州市城镇老旧小区改造专项资金管理办法》',
  '《江苏省老旧小区改造绩效评价办法》',
];

// ==================== 项目 ====================
export const mockProjects: Project[] = [
  {
    id: 1, name: '飞龙新苑改造工程', district: '新北区',
    address: '新北区飞龙中路168号', households: 2100, areaSqm: 12.8,
    renovationType: '完善类', plannedInvestment: 4800,
    startDate: '2025-03-01', endDate: '2025-12-31',
    constructionUnit: '常州市政建设集团有限公司',
    description: '对飞龙新苑小区进行全面改造，重点实施雨污分流、外墙翻新、绿化提升、停车位增设等工程。',
    status: 'active',
  },
  {
    id: 2, name: '银河湾第一城改造工程', district: '新北区',
    address: '新北区通江中路288号', households: 1286, areaSqm: 8.5,
    renovationType: '提升类', plannedInvestment: 3200,
    startDate: '2025-04-15', endDate: '2026-01-15',
    constructionUnit: '江苏华建建设有限公司',
    description: '银河湾第一城老旧小区改造，包含电梯加装、适老化改造、智慧社区建设等内容。',
    status: 'active',
  },
];

// AI 萃取模拟结果
const mockAIData = {
  keywords: [
    { keyword: '雨污分流', weight: 0.30, source: '《城市更新行动专项资金使用细则》' },
    { keyword: '适老化改造', weight: 0.25, source: '《住房城乡建设领域民生实事项目绩效管理指引》' },
    { keyword: '安防消防', weight: 0.20, source: '《常州市城镇老旧小区改造专项资金管理办法》' },
    { keyword: '节能改造', weight: 0.15, source: '《江苏省老旧小区改造绩效评价办法》' },
    { keyword: '加装电梯', weight: 0.10, source: '《住房城乡建设领域民生实事项目绩效管理指引》' },
  ],
  constraints: [
    { source: '《城市更新行动专项资金使用细则》', clause: '专项资金使用范围限于建筑本体维修、基础设施改造、环境整治及公共服务设施配套四大类', impact: '资金使用范围约束' },
    { source: '《常州市城镇老旧小区改造专项资金管理办法》', clause: '单个项目申请市级专项资金不得超过项目总投资的30%', impact: '预算上限约束' },
    { source: '《江苏省老旧小区改造绩效评价办法》', clause: '改造项目需设定不少于10项量化绩效指标，其中刚性指标不少于5项', impact: '指标数量约束' },
    { source: '《住房城乡建设领域民生实事项目绩效管理指引》', clause: '居民满意度调查覆盖率须达到被改造小区总户数的60%以上', impact: '满意度调查约束' },
  ],
  rigidIndicators: [
    { name: '工程竣工验收合格率', type: '定量' as const, target: '100%', weight: 20, source: '《江苏省老旧小区改造绩效评价办法》' },
    { name: '专项资金使用合规率', type: '定量' as const, target: '100%', weight: 15, source: '《城市更新行动专项资金使用细则》' },
    { name: '居民满意度', type: '定量' as const, target: '≥85%', weight: 15, source: '《住房城乡建设领域民生实事项目绩效管理指引》' },
    { name: '改造面积完成率', type: '定量' as const, target: '100%', weight: 10, source: '《常州市城镇老旧小区改造专项资金管理办法》' },
    { name: '安全生产零事故', type: '定性' as const, target: '零重大安全事故', weight: 10, source: '《江苏省老旧小区改造绩效评价办法》' },
    { name: '工期按时完成率', type: '定量' as const, target: '≥95%', weight: 10, source: '《常州市城镇老旧小区改造专项资金管理办法》' },
    { name: '工程变更控制率', type: '定量' as const, target: '≤10%', weight: 5, source: '《城市更新行动专项资金使用细则》' },
    { name: '资料归档完整率', type: '定量' as const, target: '100%', weight: 5, source: '《住房城乡建设领域民生实事项目绩效管理指引》' },
    { name: '信访投诉处理率', type: '定量' as const, target: '100%', weight: 5, source: '《江苏省老旧小区改造绩效评价办法》' },
    { name: '长效管理机制建立', type: '定性' as const, target: '建立并运行', weight: 5, source: '《住房城乡建设领域民生实事项目绩效管理指引》' },
  ],
};

// ==================== 绩效指标体系 ====================
const mockIndicators: PerformanceIndicator[] = [
  { id: 1, systemId: 1, code: 'PI-001', name: '工程竣工验收合格率', type: '定量', targetValue: '100%', weight: 20, dataSource: '验收报告', checkPeriod: '年度', status: '启用', sortOrder: 1 },
  { id: 2, systemId: 1, code: 'PI-002', name: '专项资金使用合规率', type: '定量', targetValue: '100%', weight: 15, dataSource: '审计报告', checkPeriod: '季度', status: '启用', sortOrder: 2 },
  { id: 3, systemId: 1, code: 'PI-003', name: '居民满意度', type: '定量', targetValue: '≥85%', weight: 15, dataSource: '满意度调查', checkPeriod: '年度', status: '启用', sortOrder: 3 },
  { id: 4, systemId: 1, code: 'PI-004', name: '改造面积完成率', type: '定量', targetValue: '100%', weight: 10, dataSource: '施工进度表', checkPeriod: '月度', status: '启用', sortOrder: 4 },
  { id: 5, systemId: 1, code: 'PI-005', name: '安全生产零事故', type: '定性', targetValue: '零重大安全事故', weight: 10, dataSource: '安全检查记录', checkPeriod: '月度', status: '启用', sortOrder: 5 },
  { id: 6, systemId: 1, code: 'PI-006', name: '工期按时完成率', type: '定量', targetValue: '≥95%', weight: 10, dataSource: '进度报告', checkPeriod: '月度', status: '启用', sortOrder: 6 },
  { id: 7, systemId: 1, code: 'PI-007', name: '工程变更控制率', type: '定量', targetValue: '≤10%', weight: 5, dataSource: '变更台账', checkPeriod: '季度', status: '启用', sortOrder: 7 },
  { id: 8, systemId: 1, code: 'PI-008', name: '资料归档完整率', type: '定量', targetValue: '100%', weight: 5, dataSource: '档案管理系统', checkPeriod: '年度', status: '启用', sortOrder: 8 },
  { id: 9, systemId: 1, code: 'PI-009', name: '信访投诉处理率', type: '定量', targetValue: '100%', weight: 5, dataSource: '投诉处理台账', checkPeriod: '季度', status: '启用', sortOrder: 9 },
  { id: 10, systemId: 1, code: 'PI-010', name: '长效管理机制建立', type: '定性', targetValue: '建立并运行', weight: 5, dataSource: '管理文件', checkPeriod: '年度', status: '启用', sortOrder: 10 },
];

export const mockIndicatorSystem: IndicatorSystem = {
  id: 1,
  projectId: 1,
  name: '飞龙新苑改造工程绩效指标体系',
  version: 1,
  status: 'published',
  keywords: mockAIData.keywords,
  constraints: mockAIData.constraints,
  rigidIndicators: mockAIData.rigidIndicators,
  indicators: mockIndicators,
};

// ==================== 执行矫正 ====================
export const mockMonitoringRecords: MonitoringRecord[] = [
  { id: 1, projectId: 1, indicatorName: '改造面积完成率', plannedValue: '12.8万㎡', actualValue: '9.6万㎡', deviationRate: -25, status: 'warning', recordedAt: '2025-08-01' },
  { id: 2, projectId: 1, indicatorName: '专项资金使用合规率', plannedValue: '100%', actualValue: '100%', deviationRate: 0, status: 'normal', recordedAt: '2025-08-01' },
  { id: 3, projectId: 1, indicatorName: '工期按时完成率', plannedValue: '≥95%', actualValue: '80%', deviationRate: -15, status: 'warning', recordedAt: '2025-08-01' },
  { id: 4, projectId: 1, indicatorName: '居民满意度', plannedValue: '≥85%', actualValue: '72%', deviationRate: -13, status: 'warning', recordedAt: '2025-08-01' },
  { id: 5, projectId: 1, indicatorName: '安全生产零事故', plannedValue: '零重大安全事故', actualValue: '零事故', deviationRate: 0, status: 'normal', recordedAt: '2025-08-01' },
  { id: 6, projectId: 1, indicatorName: '信访投诉处理率', plannedValue: '100%', actualValue: '92%', deviationRate: -8, status: 'warning', recordedAt: '2025-08-01' },
];

export const mockCorrections: CorrectionMeasure[] = [
  { id: 1, monitoringId: 1, indicatorName: '改造面积完成率', measure: '增加施工班组，优化施工工序，实行两班倒作业', responsible: '王大明', deadline: '2025-09-15', result: '进行中', status: 'in_progress' },
  { id: 2, monitoringId: 3, indicatorName: '工期按时完成率', measure: '重新编制施工进度计划，增加资源投入，召开进度协调周会', responsible: '陈建设', deadline: '2025-09-30', result: '待评估', status: 'pending' },
  { id: 3, monitoringId: 4, indicatorName: '居民满意度', measure: '开展居民座谈会，设立现场意见箱，定期通报改造进展', responsible: '刘民生', deadline: '2025-09-20', result: '', status: 'pending' },
];

// ==================== 效果鉴证 ====================
export const mockEvaluations: EvaluationReport[] = [
  {
    id: 1, projectId: 1, projectName: '飞龙新苑改造工程',
    totalScore: 92.5,
    dimensions: [
      { name: '工程管理', score: 95, maxScore: 100 },
      { name: '资金使用', score: 98, maxScore: 100 },
      { name: '居民满意度', score: 85, maxScore: 100 },
      { name: '安全文明施工', score: 92, maxScore: 100 },
      { name: '长效管理', score: 88, maxScore: 100 },
    ],
    beforeData: { '道路状况': '破损严重', '绿化率': '12%', '停车位': '86个', '安防设施': '无', '排水系统': '老化堵塞' },
    afterData: { '道路状况': '全面翻新', '绿化率': '28%', '停车位': '320个', '安防设施': '全覆盖监控', '排水系统': '雨污分流' },
    conclusion: '项目整体绩效优秀，各项指标均达到或超过预期目标。改造后小区居住环境显著改善，居民满意度持续提升。建议作为市级示范项目推广。',
    evaluator: '江苏省住建厅绩效评估组',
    createdAt: '2026-03-15',
  },
];

export const mockSatisfaction: SatisfactionSurvey[] = [
  {
    id: 1, projectId: 1, projectName: '飞龙新苑改造工程',
    surveyCount: 1280, satisfactionRate: 87.5,
    detailScores: [
      { category: '改造质量', score: 90 },
      { category: '施工管理', score: 85 },
      { category: '信息公开', score: 88 },
      { category: '投诉处理', score: 82 },
      { category: '整体满意度', score: 87 },
    ],
    feedbackSummary: '居民普遍对改造效果满意，对新增停车位和绿化提升评价最高。部分居民反映施工期间噪音影响较大，建议后续项目加强施工时段管理。',
    surveyedAt: '2025-12-20',
  },
];

// ==================== 操作日志 ====================
export const mockLogs: OperationLog[] = [
  { id: 1, user: '张建国', module: '政策管理', action: '上传文件', detail: '上传《常州市城镇老旧小区改造专项资金管理办法》', ipAddress: '192.168.1.100', createdAt: '2025-06-15 10:30:00' },
  { id: 2, user: '张建国', module: '项目管理', action: '创建项目', detail: '创建项目：飞龙新苑改造工程', ipAddress: '192.168.1.100', createdAt: '2025-06-15 11:00:00' },
  { id: 3, user: '系统', module: '智能处理', action: 'AI萃取', detail: '完成政策文件AI萃取，提取关键词5个', ipAddress: '127.0.0.1', createdAt: '2025-06-15 11:05:00' },
  { id: 4, user: '系统', module: '智能处理', action: '生成指标', detail: '生成绩效指标体系V1，含10项指标', ipAddress: '127.0.0.1', createdAt: '2025-06-15 11:08:00' },
  { id: 5, user: '张建国', module: '指标管理', action: '发布', detail: '发布绩效指标体系V1', ipAddress: '192.168.1.100', createdAt: '2025-06-20 09:30:00' },
  { id: 6, user: '李审查', module: '效果鉴证', action: '提交评估', detail: '提交飞龙新苑改造工程绩效评估报告，综合评分92.5', ipAddress: '192.168.1.102', createdAt: '2026-03-15 14:00:00' },
];

// ==================== Tab 配置 ====================
export const tabConfigs: TabConfig[] = [
  { id: 'policy', label: '政策AI萃取', icon: 'book-open', color: 'purple', bgClass: 'data-[state=active]:bg-purple-500', disabled: false },
  { id: 'input', label: '项目录入', icon: 'cloud-upload', color: 'blue', bgClass: 'data-[state=active]:bg-blue-500', disabled: false },
  { id: 'processing', label: '智能生成', icon: 'brain', color: 'cyan', bgClass: 'data-[state=active]:bg-cyan-500', disabled: false },
  { id: 'result', label: '结果输出', icon: 'file-spreadsheet', color: 'green', bgClass: 'data-[state=active]:bg-green-500', disabled: true },
  { id: 'monitoring', label: '执行矫正', icon: 'trending-up', color: 'orange', bgClass: 'data-[state=active]:bg-orange-500', disabled: false },
  { id: 'evaluation', label: '效果鉴证', icon: 'award', color: 'pink', bgClass: 'data-[state=active]:bg-pink-500', disabled: false },
  { id: 'data', label: '数据管理', icon: 'database', color: 'teal', bgClass: 'data-[state=active]:bg-teal-500', disabled: false },
];

// ==================== 步骤配置 ====================
export const stepConfigs: StepConfig[] = [
  { step: 1, label: '政策AI萃取', tabId: 'policy' },
  { step: 2, label: '项目录入', tabId: 'input' },
  { step: 3, label: '智能生成', tabId: 'processing' },
  { step: 4, label: '结果输出', tabId: 'result' },
  { step: 5, label: '执行矫正', tabId: 'monitoring' },
  { step: 6, label: '效果鉴证', tabId: 'evaluation' },
];

// ==================== 统计概览 ====================
export const mockStats = {
  totalProjects: 8,
  activeProjects: 3,
  completedProjects: 4,
  totalIndicators: 62,
  avgScore: 88.7,
};
