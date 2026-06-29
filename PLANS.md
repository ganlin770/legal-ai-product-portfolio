# 2026-06-29 法律 AI 产品运营作品集

## 目标

为 BOSS 直聘岗位“大模型+法律赛道产品运营”制作一套可投递、可展示、可上传 GitHub 的完整作品集，覆盖：

- 法律 AI 产品案例。
- PRD 与需求拆解。
- Axure 式可点击交互原型。
- 运营落地与指标方案。
- 面试话术和简历匹配说明。
- GitHub Pages 发布准备。

## 当前状态

- [x] 读取岗位截图，确认核心要求为法律 AI 场景、需求文档、Axure 原型、沟通协作和主动学习。
- [x] 读取本地简历素材，提取法学背景、AI 工具链、MCP/Skills、内容运营和数据分析经历。
- [x] 生成并接入法律 AI 产品界面概念图。
- [x] 搭建 Vite + React 项目。
- [x] 实现作品集首页、岗位匹配、产品案例、可点击原型、指标方案、竞品参考和投递摘要。
- [x] 写入 `README.md`、`docs/PRD.md`、`docs/AXURE_PROTOTYPE.md`、`docs/COMPETITIVE_RESEARCH.md`、`docs/RESUME_ALIGNMENT.md`、`docs/INTERVIEW_PITCH.md`。
- [x] 添加 GitHub Pages Actions 工作流。
- [x] 添加 Playwright QA 截图脚本。
- [x] 通过 `npm run build`。
- [x] 通过 `npm run qa`，生成桌面端、交互态和移动端截图。
- [x] 二次优化：新增 JD 逐条匹配矩阵、招聘方 30 秒判断和投递材料包。
- [x] 修复材料包文档入口，改为 GitHub 渲染文档链接，并加入 QA 链接检查。

## 验证要求

- `npm install` 无漏洞报告。
- `npm run build` 通过 TypeScript 和 Vite 构建。
- `npm run qa` 能打开 GitHub Pages base path 页面并检查关键文案。
- 桌面端和移动端截图无明显横向溢出、文字压字、主内容缺失。
- GitHub 仓库创建后，Actions 可用于发布 Pages。
- 投递材料包 4 个文档链接必须返回 200。

## 剩余工作

- [x] 初始化 Git 仓库。
- [x] 提交最小干净 diff。
- [x] 创建 GitHub 远程仓库并上传。
- [x] 启用并确认 GitHub Pages 部署状态。
