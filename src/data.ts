export const candidate = {
  name: "甘霖",
  role: "法律 AI 产品运营 / 大模型应用产品助理",
  target: "大模型+法律赛道产品运营",
  email: "2379286964@qq.com",
  phone: "18879555180",
  github: "https://github.com/ganlin770",
  education: "江西财经大学现代经济管理学院 · 法学本科 · 2026 届",
  availability: "杭州 / 深圳 / 远程 · 月内到岗",
};

export const docLinks = {
  prd: "https://github.com/ganlin770/legal-ai-product-portfolio/blob/main/docs/PRD.md",
  axure: "https://github.com/ganlin770/legal-ai-product-portfolio/blob/main/docs/AXURE_PROTOTYPE.md",
  alignment: "https://github.com/ganlin770/legal-ai-product-portfolio/blob/main/docs/RESUME_ALIGNMENT.md",
  interview: "https://github.com/ganlin770/legal-ai-product-portfolio/blob/main/docs/INTERVIEW_PITCH.md",
};

export const roleFit = [
  {
    label: "法律背景",
    proof: "法学本科，能理解合同、合规、证据链、条款风险、法律检索与责任边界。",
  },
  {
    label: "AI 产品落地",
    proof: "自建 70+ Claude Code Skills 与 20+ MCP Server，熟悉 RAG、Tool Calling、多 Agent、评测与失败恢复。",
  },
  {
    label: "需求与原型",
    proof: "本作品集交付完整 PRD、Axure 式交互说明、用户流程、指标设计和高保真可点击原型。",
  },
  {
    label: "运营闭环",
    proof: "长期运营多平台内容矩阵，跑通过选题、生产、分发、复盘、咨询转化链路。",
  },
];

export const jdMatches = [
  {
    requirement: "熟悉大模型技术或法律 AI 应用场景",
    evidence: "用 RAG、Tool Calling、多 Agent、引用证据和人工复核设计合同审查助手。",
    proof: "页面原型 + PRD 第 4-9 节",
    strength: "强匹配",
  },
  {
    requirement: "熟悉法律行业基本流程、术语及用户需求",
    evidence: "围绕合同条款、违约责任、不可抗力、知识产权、保密和审查报告组织产品流程。",
    proof: "风险条款、合同原文高亮、证据来源",
    strength: "强匹配",
  },
  {
    requirement: "能把法律专业需求拆解为可落地产品方案",
    evidence: "把上传、抽取、风险分级、引用、复核、报告、知识沉淀拆成完整工作流。",
    proof: "功能优先级 + 上线计划",
    strength: "强匹配",
  },
  {
    requirement: "需求文档编写能力",
    evidence: "交付完整 PRD，包含目标用户、MVP 范围、非目标、指标和风险边界。",
    proof: "docs/PRD.md",
    strength: "已交付",
  },
  {
    requirement: "Axure 原型与交互设计",
    evidence: "用 Web 实现 Axure 式动态面板、选中态、风险详情联动和流程状态。",
    proof: "docs/AXURE_PROTOTYPE.md",
    strength: "已交付",
  },
  {
    requirement: "沟通协作与主动学习",
    evidence: "设计法务、算法、产品、运营共同参与的人工复核和内测反馈闭环。",
    proof: "运营指标 + 团队管理原型",
    strength: "可说明",
  },
];

export const deliverables = [
  {
    title: "PRD 产品需求文档",
    desc: "目标用户、MVP、功能优先级、指标、风险边界和上线节奏。",
    href: docLinks.prd,
    cta: "打开 PRD",
  },
  {
    title: "Axure 原型说明",
    desc: "页面地图、动态面板、状态切换、异常流程和面试讲解重点。",
    href: docLinks.axure,
    cta: "看原型说明",
  },
  {
    title: "岗位匹配说明",
    desc: "逐条对应目标 JD，含简历摘要、BOSS 打招呼话术和自我介绍。",
    href: docLinks.alignment,
    cta: "看匹配表",
  },
  {
    title: "面试话术包",
    desc: "30 秒/2 分钟介绍、法律 AI 风险、上线推进和差异化回答。",
    href: docLinks.interview,
    cta: "看面试话术",
  },
];

export const productStats = [
  { value: "8", label: "核心页面原型" },
  { value: "3", label: "法律用户角色" },
  { value: "12", label: "风险条款类型" },
  { value: "4", label: "上线运营阶段" },
];

export const workflowSteps = [
  "上传合同 / 赛事规则 / 协议",
  "AI 抽取条款与义务主体",
  "风险分级与法规/案例引用",
  "生成审查报告和修改建议",
  "法务复核、协同批注、版本沉淀",
];

export const risks = [
  {
    level: "高风险",
    title: "违约责任范围过宽",
    impact: "可能把间接损失、商誉损害、维权成本全部转嫁给乙方。",
    product: "高亮原文、解释风险来源、给出可谈判替换条款。",
  },
  {
    level: "中风险",
    title: "不可抗力通知期限偏短",
    impact: "1 个工作日内通知对初创团队或跨区域活动执行不现实。",
    product: "结合合同目的建议延长至 3-5 个工作日，并保留补正机制。",
  },
  {
    level: "中风险",
    title: "知识产权归属边界不清",
    impact: "赛事方案、代码、模型输出和宣传素材可能混同归属。",
    product: "拆分既有成果、委托成果、AI 生成内容和二次开发权利。",
  },
  {
    level: "低风险",
    title: "保密范围定义宽泛",
    impact: "缺少公开信息、已知信息、独立开发成果等常见例外。",
    product: "补齐例外条款，减少后续争议和执行成本。",
  },
];

export const prototypeScreens = [
  {
    name: "工作台",
    detail: "任务队列、最近文档、风险分布、复核进度和团队协作入口。",
  },
  {
    name: "上传文档",
    detail: "支持 PDF / DOCX / TXT / ZIP，自动识别合同类型和审查目的。",
  },
  {
    name: "AI 审查中",
    detail: "展示审查步骤、召回来源、进度条和可取消/重试状态。",
  },
  {
    name: "风险列表",
    detail: "按高/中/低风险聚合条款，支持排序、筛选和责任主体过滤。",
  },
  {
    name: "风险详情",
    detail: "原文高亮、风险解释、修改建议、替代条款和引用证据。",
  },
  {
    name: "证据列表",
    detail: "法规、司法解释、案例、内部 playbook 分源展示可信度。",
  },
  {
    name: "审查报告",
    detail: "自动生成可导出报告，保留法务确认状态和版本记录。",
  },
  {
    name: "团队管理",
    detail: "分配复核人、记录批注、沉淀知识库和复用 playbook。",
  },
];

export const metrics = [
  { name: "审查效率", target: "单份 20 页合同首轮审查 < 3 分钟", owner: "产品体验" },
  { name: "召回质量", target: "高风险条款召回率 >= 90%", owner: "算法/知识库" },
  { name: "法务采纳", target: "AI 建议被人工保留或改写采纳 >= 45%", owner: "法务运营" },
  { name: "引用可信", target: "关键结论 100% 带来源与段落定位", owner: "合规安全" },
  { name: "运营转化", target: "新用户 7 日内完成 2 次审查 >= 35%", owner: "增长运营" },
];

export const launchPlan = [
  {
    phase: "MVP 验证",
    weeks: "第 1-2 周",
    tasks: "选 3 类高频合同，建立风险清单、样本文档、人工标注和审查报告模板。",
  },
  {
    phase: "内测运营",
    weeks: "第 3-4 周",
    tasks: "邀请 10-20 名法律/运营同学试用，记录误报、漏报、不可解释回答和卡点。",
  },
  {
    phase: "功能迭代",
    weeks: "第 5-6 周",
    tasks: "补齐 playbook、版本对比、批注协同、报告导出、失败重试和知识库更新。",
  },
  {
    phase: "增长投放",
    weeks: "第 7-8 周",
    tasks: "围绕合同审查、AI 法务、赛事规则审核等关键词做内容、案例和转化页。",
  },
];

export const sources = [
  {
    name: "Harvey",
    insight: "法律 AI 产品不只是聊天框，而是面向法律团队的研究、文档分析、合同智能和复杂工作流平台。",
    url: "https://www.harvey.ai/",
  },
  {
    name: "Thomson Reuters CoCounsel Legal",
    insight: "可信来源、可见推理步骤、文档分析、起草和端到端 agentic workflow 是法律 AI 的关键能力。",
    url: "https://legal.thomsonreuters.com/en/products/cocounsel-legal",
  },
  {
    name: "Lexis+ with Protege",
    insight: "法律 AI 需要把研究、起草、组织内部知识、Vault 文档集和引用校验整合到同一个工作流。",
    url: "https://www.lexisnexis.com/en-us/products/lexis-plus-protege.page",
  },
  {
    name: "Axure RP",
    insight: "复杂业务原型应体现事件触发、条件逻辑、动态面板、表单和数据驱动列表，而不是静态页面截图。",
    url: "https://www.axure.com/",
  },
];
