import { useMemo, useState, type ReactNode } from "react";
import {
  candidate,
  deliverables,
  docLinks,
  jdMatches,
  launchPlan,
  metrics,
  productStats,
  prototypeScreens,
  risks,
  roleFit,
  sources,
  workflowSteps,
} from "./data";

type IconName =
  | "shield"
  | "workflow"
  | "file"
  | "search"
  | "check"
  | "chart"
  | "spark"
  | "user"
  | "link";

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<IconName, ReactNode> = {
    shield: (
      <>
        <path d="M12 3 5 6v5.2c0 4.5 2.9 7.8 7 9.8 4.1-2 7-5.3 7-9.8V6l-7-3Z" />
        <path d="m8.8 12.1 2.1 2.1 4.4-4.7" />
      </>
    ),
    workflow: (
      <>
        <rect x="3.5" y="4" width="6" height="5.4" rx="1.2" />
        <rect x="14.5" y="4" width="6" height="5.4" rx="1.2" />
        <rect x="9" y="14.6" width="6" height="5.4" rx="1.2" />
        <path d="M9.5 6.7h5" />
        <path d="M17.5 9.4v2.2c0 1.5-1.1 2.6-2.6 2.6H12" />
        <path d="M6.5 9.4v2.2c0 1.5 1.1 2.6 2.6 2.6H12" />
      </>
    ),
    file: (
      <>
        <path d="M6 3.8h7.2L18 8.6v11.6H6V3.8Z" />
        <path d="M13 4v5h5" />
        <path d="M8.7 12.4h6.5M8.7 15.5h6.5" />
      </>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="5.7" />
        <path d="m15.2 15.2 4.3 4.3" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.2 2.4 2.4 4.9-5.2" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19.5h16" />
        <path d="M6.5 16.5v-4.8" />
        <path d="M11.7 16.5V7" />
        <path d="M16.9 16.5v-7" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3.2 13.7 9l5.8 1.8-5.8 1.8L12 18.4l-1.7-5.8-5.8-1.8L10.3 9 12 3.2Z" />
        <path d="M18.5 15.5 19.2 18l2.5.7-2.5.8-.7 2.5-.8-2.5-2.5-.8 2.5-.7.8-2.5Z" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.7" />
        <path d="M5.4 20c.9-4 3.1-6 6.6-6s5.7 2 6.6 6" />
      </>
    ),
    link: (
      <>
        <path d="M10.4 13.6a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7l-1.1 1.1" />
        <path d="M13.6 10.4a4 4 0 0 0-5.7 0l-2.3 2.3a4 4 0 0 0 5.7 5.7l1.1-1.1" />
      </>
    ),
  };

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {paths[name]}
    </svg>
  );
}

function SectionTitle({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="section-title">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      <span>{body}</span>
    </div>
  );
}

function App() {
  const [activePrototype, setActivePrototype] = useState(3);
  const [activeRisk, setActiveRisk] = useState(0);
  const selectedRisk = risks[activeRisk];
  const activeScreen = prototypeScreens[activePrototype];

  const riskCounts = useMemo(() => {
    return risks.reduce(
      (acc, item) => {
        if (item.level === "高风险") acc.high += 1;
        if (item.level === "中风险") acc.mid += 1;
        if (item.level === "低风险") acc.low += 1;
        return acc;
      },
      { high: 0, mid: 0, low: 0 },
    );
  }, []);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark">
            <Icon name="shield" />
          </span>
          <span>
            <strong>Ganlin Legal AI</strong>
            <small>Product Ops Portfolio</small>
          </span>
        </a>
        <nav aria-label="作品集导航">
          <a href="#fit">岗位匹配</a>
          <a href="#materials">投递包</a>
          <a href="#prototype">交互原型</a>
          <a href="#prd">PRD</a>
          <a href="#ops">运营方案</a>
        </nav>
        <a className="topbar-action" href={candidate.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-label">{candidate.target}</p>
          <h1>法律 AI 合同审查助手：从岗位要求到可落地产品方案</h1>
          <p className="hero-lead">
            这是为法律 AI 产品运营岗位定制的完整作品集：用法学背景理解业务，用大模型工具链做可追溯审查，用 Axure
            式原型和 PRD 证明我能把法律需求拆成产品功能、指标和上线动作。
          </p>
          <div className="hero-actions" aria-label="主要操作">
            <a className="primary-button" href="#prototype">
              查看可点击原型
            </a>
            <a className="secondary-button" href="#materials">
              投递材料包
            </a>
            <a className="secondary-button" href={docLinks.prd} target="_blank" rel="noreferrer">
              阅读 PRD 文档
            </a>
          </div>
          <dl className="identity-strip">
            <div>
              <dt>候选人</dt>
              <dd>{candidate.name}</dd>
            </div>
            <div>
              <dt>定位</dt>
              <dd>{candidate.role}</dd>
            </div>
            <div>
              <dt>教育</dt>
              <dd>{candidate.education}</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <img
            src={`${import.meta.env.BASE_URL}assets/hero-legal-ai-caseflow.png`}
            alt="法律 AI 合同审查助手产品界面概念图"
          />
        </div>
      </section>

      <section className="decision-strip" aria-label="招聘方快速判断">
        <div>
          <strong>招聘方 30 秒判断</strong>
          <span>法律背景 + AI 工具链 + 产品原型 + 运营指标，一页内能看到岗位要求的完整证据。</span>
        </div>
        <div>
          <strong>最该先看</strong>
          <span>可点击原型、PRD、岗位匹配说明、面试话术包。</span>
        </div>
        <div>
          <strong>投递定位</strong>
          <span>不是泛内容运营，定位为法律 AI 产品运营 / 大模型应用产品助理。</span>
        </div>
      </section>

      <section className="fit-band" id="fit">
        <SectionTitle
          eyebrow="Position Match"
          title="直接对齐岗位要求"
          body="截图岗位要求不是泛 AI 运营，而是法律场景 + 产品需求 + Axure 原型 + 跨团队落地。作品集按这个评估框架组织。"
        />
        <div className="fit-grid">
          {roleFit.map((item) => (
            <article className="fit-card" key={item.label}>
              <div className="card-icon">
                <Icon name={item.label === "法律背景" ? "shield" : item.label === "AI 产品落地" ? "spark" : item.label === "需求与原型" ? "workflow" : "chart"} />
              </div>
              <h3>{item.label}</h3>
              <p>{item.proof}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="jd-match" aria-label="岗位要求逐条匹配">
        <SectionTitle
          eyebrow="JD Evidence"
          title="把岗位要求逐条转成证据"
          body="这块专门给 HR、产品负责人和面试官快速扫读：每条岗位要求都对应到页面、文档或交互原型中的可验证材料。"
        />
        <div className="jd-table">
          {jdMatches.map((item, index) => (
            <article className="jd-row" key={item.requirement}>
              <span className="jd-index">{index + 1}</span>
              <div>
                <strong>{item.requirement}</strong>
                <p>{item.evidence}</p>
              </div>
              <span className="jd-proof">{item.proof}</span>
              <span className="jd-strength">{item.strength}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="materials" id="materials">
        <SectionTitle
          eyebrow="Application Pack"
          title="投递材料包"
          body="把面试官可能追问的材料提前准备好：产品方案、Axure 原型、岗位匹配和口头表达都能直接打开。"
        />
        <div className="materials-grid">
          {deliverables.map((item) => (
            <a className="material-card" href={item.href} target="_blank" rel="noreferrer" key={item.title}>
              <Icon name="file" />
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
              <em>{item.cta}</em>
            </a>
          ))}
        </div>
      </section>

      <section className="case-overview" id="prd">
        <div className="case-copy">
          <SectionTitle
            eyebrow="Case Study"
            title="产品案例：Legal AI CaseFlow 合同审查助手"
            body="面向律师、企业法务、赛事/活动运营团队，解决合同和规则文件审查慢、风险不可追溯、报告难复用的问题。"
          />
          <div className="workflow">
            {workflowSteps.map((step, index) => (
              <div className="workflow-step" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="stats-panel">
          {productStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="prototype" id="prototype">
        <SectionTitle
          eyebrow="Axure-Style Prototype"
          title="可点击交互原型"
          body="这里用 Web 实现 Axure 原型的核心交互：动态面板、选中态、风险详情联动、步骤流转和报告状态。"
        />

        <div className="app-shell">
          <aside className="prototype-sidebar" aria-label="文档和审查任务">
            <div className="sidebar-head">
              <Icon name="file" />
              <span>文档管理</span>
            </div>
            {["采购框架合同_v2.1.pdf", "NDA 保密协议模板.docx", "赛事合作协议.pdf"].map((doc, index) => (
              <button className={index === 0 ? "doc-row active" : "doc-row"} key={doc} type="button">
                <span className="doc-file">PDF</span>
                <span>
                  <strong>{doc}</strong>
                  <small>{index === 0 ? "当前审查" : "待处理"}</small>
                </span>
              </button>
            ))}
            <div className="task-card">
              <small>审查任务</small>
              <strong>采购框架合同审查</strong>
              <span>风险 {risks.length} 项 · 证据 9 条 · 进度 65%</span>
            </div>
          </aside>

          <section className="document-panel" aria-label="合同原文和原型流程">
            <div className="document-toolbar">
              <div>
                <strong>采购框架合同_v2.1.pdf</strong>
                <span>字数 18,732 · 页数 24 · 上传时间 2026-06-29</span>
              </div>
              <button type="button">
                <Icon name="search" />
                搜索条款
              </button>
            </div>

            <div className="contract-text">
              <h3>第七条 违约责任</h3>
              <p>
                7.1 任何一方违反本合同约定，应向守约方承担违约责任，
                <mark>违约方应赔偿守约方因此遭受的全部损失，包括但不限于直接损失、间接损失、可得利益损失及为实现债权所支出的合理费用</mark>。
              </p>
              <p>
                7.2 若因不可抗力导致本合同无法履行，受影响方应在不可抗力事件发生后
                <mark className="soft">1 个工作日内书面通知对方</mark>，并在合理期限内提供证明文件。
              </p>
              <h3>第八条 知识产权</h3>
              <p>
                8.1 甲方保证其向乙方提供的资料、信息、技术及相关成果不侵犯第三方合法权益。乙方交付成果的权属由双方另行确认。
              </p>
            </div>

            <div className="prototype-flow" aria-label="原型步骤">
              {prototypeScreens.map((screen, index) => (
                <button
                  className={activePrototype === index ? "flow-node active" : "flow-node"}
                  key={screen.name}
                  onClick={() => setActivePrototype(index)}
                  type="button"
                >
                  <span>{index + 1}</span>
                  {screen.name}
                </button>
              ))}
            </div>
            <div className="selected-screen">
              <strong>{activeScreen.name}</strong>
              <p>{activeScreen.detail}</p>
            </div>
          </section>

          <aside className="risk-panel" aria-label="风险条款和证据">
            <div className="risk-summary">
              <Icon name="shield" />
              <div>
                <strong>合同整体风险：中等</strong>
                <span>
                  高风险 {riskCounts.high} · 中风险 {riskCounts.mid} · 低风险 {riskCounts.low}
                </span>
              </div>
            </div>

            <div className="risk-list">
              {risks.map((risk, index) => (
                <button
                  className={activeRisk === index ? "risk-item active" : "risk-item"}
                  key={risk.title}
                  onClick={() => setActiveRisk(index)}
                  type="button"
                >
                  <span className={risk.level === "高风险" ? "risk-tag high" : risk.level === "中风险" ? "risk-tag mid" : "risk-tag low"}>
                    {risk.level}
                  </span>
                  <strong>{risk.title}</strong>
                </button>
              ))}
            </div>

            <div className="risk-detail">
              <h3>{selectedRisk.title}</h3>
              <p>{selectedRisk.impact}</p>
              <div>
                <strong>产品处理</strong>
                <span>{selectedRisk.product}</span>
              </div>
            </div>

            <div className="evidence-box">
              <h3>引用证据</h3>
              <ol>
                <li>民法典合同编相关条款定位</li>
                <li>同类采购合同审查 playbook</li>
                <li>历史审查意见和人工确认记录</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <section className="metrics" id="ops">
        <SectionTitle
          eyebrow="Launch Ops"
          title="运营落地与指标设计"
          body="产品运营岗位最需要看到的不是功能堆叠，而是如何验证、上线、复盘和持续提高法律 AI 的可信度。"
        />
        <div className="metrics-grid">
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.name}>
              <Icon name="chart" />
              <h3>{metric.name}</h3>
              <p>{metric.target}</p>
              <span>{metric.owner}</span>
            </article>
          ))}
        </div>
        <div className="launch-timeline">
          {launchPlan.map((phase) => (
            <article key={phase.phase}>
              <small>{phase.weeks}</small>
              <h3>{phase.phase}</h3>
              <p>{phase.tasks}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="source-section">
        <SectionTitle
          eyebrow="Research Base"
          title="竞品和工具参考"
          body="公开竞品参考帮助作品集靠近真实法律 AI 产品，而不是只停留在概念页面。"
        />
        <div className="source-grid">
          {sources.map((source) => (
            <a className="source-card" href={source.url} target="_blank" rel="noreferrer" key={source.name}>
              <Icon name="link" />
              <strong>{source.name}</strong>
              <span>{source.insight}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="resume-close">
        <div>
          <SectionTitle
            eyebrow="For Recruiters"
            title="30 秒投递摘要"
            body="我不是把法律和 AI 简单放在简历里，而是能把法律业务问题拆成产品需求、交互原型、评测指标和运营动作。"
          />
          <p>
            对这个岗位，我的最大匹配点是：法学背景让我能听懂法律需求，大模型工具链经验让我知道 AI 产品的真实边界，
            内容/运营闭环经验让我能把功能转化为用户使用、反馈和增长。本作品集就是一次端到端证明。
          </p>
        </div>
        <address>
          <span>{candidate.email}</span>
          <span>{candidate.phone}</span>
          <span>{candidate.availability}</span>
          <a href={candidate.github} target="_blank" rel="noreferrer">
            github.com/ganlin770
          </a>
        </address>
      </section>
    </main>
  );
}

export default App;
