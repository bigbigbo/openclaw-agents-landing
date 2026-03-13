type AgentCard = {
  accent: string;
  nameEn: string;
  nameZh: string;
  roleEn: string;
  roleZh: string;
  toneEn: string;
  toneZh: string;
  tasksEn: string[];
  tasksZh: string[];
};

type SurfaceCard = {
  titleEn: string;
  titleZh: string;
  bodyEn: string;
  bodyZh: string;
};

const mainAgents: AgentCard[] = [
  {
    accent: "#c9ff66",
    nameEn: "Builder",
    nameZh: "构建代理",
    roleEn: "Turns product intent into code, interface polish, and working documentation inside the active repository.",
    roleZh: "把产品意图落到当前仓库中的代码实现、界面打磨与可运行文档上。",
    toneEn: "Direct, pragmatic, implementation-heavy.",
    toneZh: "直接、务实、偏实现。",
    tasksEn: ["Next.js features", "Refactors and docs", "Build fixes"],
    tasksZh: ["Next.js 功能开发", "重构与文档整理", "构建问题修复"],
  },
  {
    accent: "#7ce0d3",
    nameEn: "Research",
    nameZh: "研究代理",
    roleEn: "Collects context, compares options, and reduces ambiguity before expensive work starts.",
    roleZh: "在高成本执行前收集上下文、比较方案并压缩不确定性。",
    toneEn: "Curious, sourced, concise.",
    toneZh: "好奇、有依据、简明。",
    tasksEn: ["Source gathering", "Technical comparisons", "Bilingual briefs"],
    tasksZh: ["资料收集", "技术方案对比", "双语简报整理"],
  },
  {
    accent: "#ff936a",
    nameEn: "QA Scout",
    nameZh: "验证代理",
    roleEn: "Looks for regressions, weak assumptions, and gaps between a promise and the shipped result.",
    roleZh: "检查回归、脆弱假设，以及承诺与实际交付之间的偏差。",
    toneEn: "Skeptical, precise, risk-first.",
    toneZh: "怀疑、精确、风险优先。",
    tasksEn: ["Edge-case review", "Acceptance checks", "Release notes"],
    tasksZh: ["边界场景检查", "验收校验", "发布说明整理"],
  },
  {
    accent: "#8aa6ff",
    nameEn: "Coordinator",
    nameZh: "协同代理",
    roleEn: "Packages requests, sequences handoffs, and keeps the human operator informed across surfaces.",
    roleZh: "负责打包请求、安排交接，并在不同入口持续同步给人类操作者。",
    toneEn: "Calm, structured, deadline-aware.",
    toneZh: "冷静、结构化、对节奏敏感。",
    tasksEn: ["Task framing", "Cross-agent routing", "Status summaries"],
    tasksZh: ["任务定义", "跨代理路由", "状态摘要"],
  },
];

const opsAgents: AgentCard[] = [
  {
    accent: "#f4d35e",
    nameEn: "DevOps Sentinel",
    nameZh: "运维守望",
    roleEn: "Keeps runtimes, process health, environment assumptions, and local safety rails stable on macOS.",
    roleZh: "保障 macOS 上的运行时、进程健康、环境假设与本地安全边界保持稳定。",
    toneEn: "Operational, cautious, measurable.",
    toneZh: "运维化、谨慎、可度量。",
    tasksEn: ["Service checks", "Runtime logs", "Environment guardrails"],
    tasksZh: ["服务检查", "运行日志观察", "环境边界维护"],
  },
  {
    accent: "#ff7b54",
    nameEn: "Gateway Router",
    nameZh: "网关路由",
    roleEn: "Normalizes prompts from Feishu and local chat, attaches scope, then routes work to the right agents.",
    roleZh: "把来自飞书和本地聊天的请求标准化、补齐作用域，再路由给合适的代理。",
    toneEn: "Terse, policy-aware, throughput-focused.",
    toneZh: "简短、遵循策略、注重吞吐。",
    tasksEn: ["Ingress routing", "Conversation IDs", "Surface-aware dispatch"],
    tasksZh: ["入口路由", "会话 ID 管理", "按界面分发"],
  },
];

const surfaces: SurfaceCard[] = [
  {
    titleEn: "Feishu",
    titleZh: "飞书",
    bodyEn: "Best for approvals, async updates, and cross-functional visibility when multiple people need the same thread.",
    bodyZh: "适合审批、异步更新和跨团队同步，让多人围绕同一条线索协作。",
  },
  {
    titleEn: "Terminal + local chat",
    titleZh: "终端与本地聊天",
    bodyEn: "Best for fast debugging, file-aware edits, and short feedback loops when the repo is already open on this Mac.",
    bodyZh: "适合快速调试、基于文件的编辑，以及在这台 Mac 上直接对仓库进行短反馈回路。",
  },
  {
    titleEn: "Gateway",
    titleZh: "统一网关",
    bodyEn: "Keeps these surfaces aligned so one task can begin in chat, continue in code, and return with auditable context.",
    bodyZh: "把这些入口保持在同一上下文中，让任务可以从聊天发起、在代码里推进，并带着可审计信息返回。",
  },
];

const collaborationSteps = [
  {
    step: "01",
    titleEn: "Intake",
    titleZh: "收件",
    bodyEn: "A human request enters through Feishu or a local chat surface and receives clear scope.",
    bodyZh: "人类请求从飞书或本地聊天入口进入，并被赋予明确的目标范围。",
  },
  {
    step: "02",
    titleEn: "Framing",
    titleZh: "定界",
    bodyEn: "The coordinator names constraints, expected artifacts, and the repo area that will be touched.",
    bodyZh: "协同代理定义约束、期望产物，以及将被修改的仓库区域。",
  },
  {
    step: "03",
    titleEn: "Execution",
    titleZh: "执行",
    bodyEn: "Main agents work in parallel where possible, while the gateway preserves context and handoff state.",
    bodyZh: "主力代理在可并行时并行工作，同时网关维护上下文和交接状态。",
  },
  {
    step: "04",
    titleEn: "Validation",
    titleZh: "验证",
    bodyEn: "QA Scout and DevOps Sentinel verify the result before it returns to the human with evidence.",
    bodyZh: "验证代理和运维守望在结果返回给人类前完成核验，并附上证据。",
  },
];

const highlights = [
  {
    labelEn: "Local-first",
    labelZh: "本地优先",
    bodyEn: "Code, builds, and context stay close to the machine doing the work.",
    bodyZh: "代码、构建与上下文都贴近执行工作的机器本身。",
  },
  {
    labelEn: "Bilingual output",
    labelZh: "双语输出",
    bodyEn: "English and Chinese live together so technical and business readers can share the same page.",
    bodyZh: "中英文并列呈现，让技术与业务读者共享同一页面。",
  },
  {
    labelEn: "Human in the loop",
    labelZh: "人类在环",
    bodyEn: "Agents accelerate execution, but approvals, strategy, and risk calls remain explicit.",
    bodyZh: "代理负责提速执行，但审批、策略与风险判断仍然保持显式由人决策。",
  },
];

function SectionHeading({
  eyebrow,
  titleEn,
  titleZh,
  bodyEn,
  bodyZh,
}: {
  eyebrow: string;
  titleEn: string;
  titleZh: string;
  bodyEn: string;
  bodyZh: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-face mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {titleEn}
      </h2>
      <p className="mt-3 text-lg text-slate-700">{titleZh}</p>
      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">{bodyEn}</p>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{bodyZh}</p>
    </div>
  );
}

function AgentPanel({ agent }: { agent: AgentCard }) {
  return (
    <article className="card-surface h-full rounded-[28px] p-6">
      <div
        className="mb-5 h-1.5 w-20 rounded-full"
        style={{ backgroundColor: agent.accent }}
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="display-face text-2xl font-semibold text-slate-950">
            {agent.nameEn}
          </h3>
          <p className="mt-1 text-sm uppercase tracking-[0.24em] text-slate-500">
            {agent.nameZh}
          </p>
        </div>
        <div
          className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700"
          style={{ borderColor: agent.accent }}
        >
          Active
        </div>
      </div>

      <div className="mt-6 space-y-4 text-sm leading-6 text-slate-700">
        <div>
          <p className="info-label">Role / 角色</p>
          <p className="mt-2">{agent.roleEn}</p>
          <p className="mt-1 text-slate-600">{agent.roleZh}</p>
        </div>

        <div>
          <p className="info-label">Tone / 语气</p>
          <p className="mt-2">{agent.toneEn}</p>
          <p className="mt-1 text-slate-600">{agent.toneZh}</p>
        </div>

        <div>
          <p className="info-label">Typical tasks / 典型任务</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {agent.tasksEn.map((task) => (
              <span key={task} className="pill">
                {task}
              </span>
            ))}
            {agent.tasksZh.map((task) => (
              <span key={task} className="pill pill-soft">
                {task}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="page-shell">
      <div className="floating-orb floating-orb-left" aria-hidden="true" />
      <div className="floating-orb floating-orb-right" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-6 sm:px-8 lg:px-12">
        <header className="sticky top-4 z-30 mx-auto mb-8 flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/70 px-4 py-3 shadow-[0_20px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
              OpenClaw Agents
            </p>
            <p className="display-face text-lg font-semibold text-slate-950">
              This Mac, bilingual, local-first
            </p>
          </div>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
            <a href="#agents" className="hover:text-slate-950">
              Agents / 代理
            </a>
            <a href="#devops" className="hover:text-slate-950">
              DevOps / 运维
            </a>
            <a href="#surfaces" className="hover:text-slate-950">
              Gateway / 网关
            </a>
            <a href="#workspace" className="hover:text-slate-950">
              Workspace / 工作区
            </a>
          </nav>
        </header>

        <section className="hero-grid fade-up items-start gap-8">
          <div className="section-shell overflow-hidden px-7 py-10 sm:px-10 sm:py-12">
            <div className="hero-gridline" aria-hidden="true" />
            <p className="eyebrow">OpenClaw Agents on This Mac / 运行在这台 Mac 上的 OpenClaw 智能体</p>
            <h1 className="display-face mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Local agents that plan, build, verify, and operate with human guidance.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
              OpenClaw turns this Mac into a focused delivery surface: requests come through chat,
              pass a gateway, land in the right agent, and return with code, docs, or operational
              evidence.
            </p>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
              OpenClaw 让这台 Mac 成为面向交付的本地工作面板: 请求从聊天入口进入，经过统一网关，
              被送往合适的代理，再带着代码、文档或运维证据返回给人。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="pill pill-lime">Bilingual / 双语</span>
              <span className="pill">Feishu + chat surfaces / 飞书与聊天入口</span>
              <span className="pill">Local workspace / 本地工作区</span>
              <span className="pill">Human-reviewed / 人类复核</span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a className="action-button action-button-primary" href="#agents">
                Explore the agents / 查看代理
              </a>
              <a className="action-button" href="#workspace">
                See the local workspace / 查看工作区
              </a>
            </div>
          </div>

          <aside className="section-shell section-dark p-7 sm:p-8">
            <p className="eyebrow eyebrow-dark">Operating model / 运行模型</p>
            <div className="mt-6 space-y-3">
              <div className="topology-node">
                <p className="topology-title">Feishu / 飞书</p>
                <p className="topology-body">
                  Approvals, async threads, stakeholder updates.
                </p>
              </div>
              <div className="topology-node">
                <p className="topology-title">Local chat / 本地聊天</p>
                <p className="topology-body">
                  Fast debugging, repo-aware execution, short loops.
                </p>
              </div>
              <div className="topology-node topology-node-highlight">
                <p className="topology-title">Gateway / 网关</p>
                <p className="topology-body">
                  Normalizes intent, attaches context, routes work.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="topology-node compact-node">
                  <p className="topology-title">Main agents / 主力代理</p>
                  <p className="topology-body">Build, research, coordinate, validate.</p>
                </div>
                <div className="topology-node compact-node">
                  <p className="topology-title">DevOps / 运维层</p>
                  <p className="topology-body">Runtime checks, logs, safe delivery.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[24px] border border-white/10 bg-white/6 p-5">
              <p className="info-label info-label-dark">Human stays in the loop / 人类始终在环</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The stack is optimized for velocity, but strategic choices, approvals, and final risk
                acceptance remain explicit human decisions.
              </p>
            </div>
          </aside>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((highlight, index) => (
            <article
              key={highlight.labelEn}
              className={`card-surface rounded-[26px] p-6 fade-up fade-up-delay-${index + 1}`}
            >
              <p className="eyebrow">{highlight.labelEn}</p>
              <h2 className="mt-4 text-xl font-semibold text-slate-950">{highlight.labelZh}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-700">{highlight.bodyEn}</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">{highlight.bodyZh}</p>
            </article>
          ))}
        </section>

        <section id="agents" className="section-shell mt-20 px-7 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="Main Agents / 主力代理"
            titleEn="Each main agent has a distinct role, tone, and delivery shape."
            titleZh="每个主力代理都有清晰的角色、语气和交付轮廓。"
            bodyEn="The front line is intentionally specialized. Each agent is easier to trust when its job is narrow, its tone is predictable, and its outputs are easy to review."
            bodyZh="前线代理被刻意设计为职责明确。只有当任务边界清晰、语气稳定、产物容易复核时，人类才更容易信任它们。"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {mainAgents.map((agent) => (
              <AgentPanel key={agent.nameEn} agent={agent} />
            ))}
          </div>
        </section>

        <section id="devops" className="section-shell mt-20 px-7 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="DevOps Layer / 运维层"
            titleEn="The operational layer keeps the stack reliable while the main agents stay fast."
            titleZh="运维层保证系统可靠，让主力代理可以专注于速度与执行。"
            bodyEn="OpenClaw works best when the operational concerns are explicit instead of hidden: process health, routing, environment safety, and the path from draft work to a clean delivery."
            bodyZh="OpenClaw 在运维问题被显式管理时效果最佳: 进程健康、路由、环境安全，以及从草稿工作到干净交付的路径都需要被单独照看。"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {opsAgents.map((agent) => (
              <AgentPanel key={agent.nameEn} agent={agent} />
            ))}
          </div>
        </section>

        <section className="section-shell mt-20 px-7 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="Collaboration Loop / 协作回路"
            titleEn="Requests move through a compact handoff model instead of a vague swarm."
            titleZh="请求通过紧凑的交接模型流转，而不是落入模糊的群体式协作。"
            bodyEn="OpenClaw is designed for deliberate cooperation. The gateway frames the task, the coordinator preserves context, specialists execute, and QA plus DevOps close the loop before the answer goes back."
            bodyZh="OpenClaw 的核心是有意图的协作。网关定义任务，协同代理保留上下文，专长代理执行，验证代理与运维层在结果返回前完成闭环。"
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            {collaborationSteps.map((step) => (
              <article key={step.step} className="card-surface rounded-[26px] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                  {step.step}
                </p>
                <h3 className="display-face mt-4 text-2xl font-semibold text-slate-950">
                  {step.titleEn}
                </h3>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-slate-500">
                  {step.titleZh}
                </p>
                <p className="mt-5 text-sm leading-7 text-slate-700">{step.bodyEn}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.bodyZh}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="surfaces" className="section-shell mt-20 px-7 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="Gateway + Surfaces / 网关与交互界面"
            titleEn="Feishu, local chat, and the gateway form the communication fabric."
            titleZh="飞书、本地聊天与统一网关共同构成沟通织网。"
            bodyEn="The same task can start as a message, continue as file edits, and finish as a verified answer. The gateway makes these surfaces feel like one system instead of separate tools."
            bodyZh="同一个任务可以从消息开始，在文件编辑中推进，并以验证后的答案结束。统一网关让这些入口表现得像同一个系统，而不是割裂的工具集。"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {surfaces.map((surface) => (
              <article key={surface.titleEn} className="card-surface rounded-[26px] p-6">
                <p className="eyebrow">{surface.titleEn}</p>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{surface.titleZh}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-700">{surface.bodyEn}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{surface.bodyZh}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workspace" className="section-shell mt-20 px-7 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="Local Workspace / 本地工作区"
            titleEn="The workspace is part of the product: fast feedback, visible files, and local accountability."
            titleZh="工作区本身也是产品的一部分: 反馈快、文件可见、责任边界明确。"
            bodyEn="This Mac is not just a thin client. It holds the repo, the build commands, the local artifacts, and the short path between a decision and a validated change."
            bodyZh="这台 Mac 不是薄客户端。它承载仓库、构建命令、本地产物，以及从决策到验证改动之间最短的路径。"
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
            <article className="section-dark rounded-[28px] p-7">
              <p className="eyebrow eyebrow-dark">Current footprint / 当前落点</p>
              <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/60">
                <pre className="overflow-x-auto px-5 py-6 font-mono text-sm leading-7 text-slate-200">
{`/Users/zxiaobo/Desktop/workspace
├── openclaw-agents-landing
│   ├── app/
│   ├── public/
│   ├── README.md
│   └── package.json
├── other local repos
└── shared notes and build artifacts`}
                </pre>
              </div>
            </article>

            <div className="grid gap-5">
              <article className="card-surface rounded-[26px] p-6">
                <p className="info-label">What the workspace enables / 工作区带来的能力</p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                  <li>Direct file access for precise edits, reviews, and README maintenance.</li>
                  <li>直接访问文件，适合精确编辑、代码审查与 README 维护。</li>
                  <li>Fast local commands like `npm run dev` and `npm run build` for validation.</li>
                  <li>通过 `npm run dev` 和 `npm run build` 快速完成本地验证。</li>
                </ul>
              </article>

              <article className="card-surface rounded-[26px] p-6">
                <p className="info-label">Shared contract / 共享契约</p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                  <li>Humans define direction, constraints, and the final bar for acceptance.</li>
                  <li>人类定义方向、约束与最终验收标准。</li>
                  <li>Agents supply speed, synthesis, implementation, and operational evidence.</li>
                  <li>代理提供速度、综合分析、实现能力与运维证据。</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <footer className="mt-20 pb-6">
          <div className="section-shell px-7 py-8 sm:px-10">
            <p className="eyebrow">OpenClaw / 开放爪系统</p>
            <p className="display-face mt-4 text-3xl font-semibold text-slate-950">
              Built for focused execution on one Mac, with people still making the important calls.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
              为单台 Mac 上的高质量执行而构建，同时把真正重要的判断保留给人。
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
