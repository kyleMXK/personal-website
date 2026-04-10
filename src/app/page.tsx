const contactItems = [
  {
    label: "邮箱",
    value: "21659241@qq.com",
    href: "mailto:21659241@qq.com",
  },
  {
    label: "微信",
    value: "_AMD_Yes",
  },
  {
    label: "电话",
    value: "17535250125",
    href: "tel:17535250125",
  },
];

export default function Home() {
  return (
    <main className="page-shell min-h-screen pb-24">
      <section className="section-container pt-8 sm:pt-10">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 text-sm text-neutral-700">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>动画创作者 / AI 创作学习者</span>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#about">关于</a>
            <a href="#projects">项目</a>
            <a href="#writing">文章</a>
            <a href="#contact">联系</a>
          </nav>
        </div>
      </section>

      <section className="section-container relative pt-20 sm:pt-28">
        <div className="max-w-4xl">
          <span className="mb-6 inline-flex rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-neutral-700 shadow-sm">
            以动画叙事、视觉表达与 AI 创作探索个人风格边界
          </span>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-6xl sm:leading-[1.08]">
            我是马旭坤
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600 sm:text-2xl sm:leading-10">
            在硅基与碳基的对话间，做未来的译者。
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl">
            这里是我的个人网站，用来沉淀创作背景、职业经历与未来将持续更新的项目和文章。它会像一份不断生长的数字作品集，慢慢呈现我的观察、表达与实践。
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-7 py-3 text-sm font-medium text-white shadow-[0_12px_40px_rgba(24,24,27,0.18)] hover:-translate-y-0.5"
            >
              了解我的经历
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/70 px-7 py-3 text-sm font-medium text-neutral-800 hover:-translate-y-0.5"
            >
              联系我
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-panel rounded-[32px] p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">当前状态</p>
            <div className="mt-6 grid gap-8 sm:grid-cols-3">
              <div>
                <div className="text-3xl font-semibold">01</div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">动画系毕业，持续从视觉叙事中提炼表达方式。</p>
              </div>
              <div>
                <div className="text-3xl font-semibold">02</div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">正在学习和实践 AI 创作，寻找技术与审美之间的新接口。</p>
              </div>
              <div>
                <div className="text-3xl font-semibold">03</div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">网站先建立基础结构，后续逐步补充项目案例与文章内容。</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[32px] p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.24em] text-neutral-500">关注方向</p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-neutral-600">
              <li>动画语言与镜头叙事</li>
              <li>二维原画与视觉表现</li>
              <li>AI 辅助创作与新的表达方式</li>
              <li>把个人经历整理成可持续更新的数字档案</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="about" className="section-container pt-28">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">About</p>
            <h2 className="section-title mt-5">从动画训练出发，在传统创作经验与 AI 之间继续探索。</h2>
          </div>
          <div className="glass-panel rounded-[32px] p-8 sm:p-10">
            <p className="section-copy">
              我毕业于动画系，目前是一名 AI 创作学习者。过去曾在多家动画公司担任分镜师、二维动画原画师，长期参与视觉叙事与画面表达相关工作。这些经历让我持续关注图像、节奏、镜头和情绪之间的关系，也让我更在意技术如何服务创作，而不是替代创作本身。
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-black/8 bg-white/50 p-5">
                <div className="text-sm text-neutral-500">教育与学习方向</div>
                <div className="mt-2 text-lg font-medium">动画专业背景 / AI 创作持续学习</div>
              </div>
              <div className="rounded-3xl border border-black/8 bg-white/50 p-5">
                <div className="text-sm text-neutral-500">职业经历</div>
                <div className="mt-2 text-lg font-medium">分镜师 / 二维动画原画师</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section-container pt-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">Projects</p>
            <h2 className="section-title mt-5">项目内容正在整理中，后续会逐步公开。</h2>
          </div>
          <p className="hidden max-w-md text-sm leading-7 text-neutral-500 md:block">
            当前先保留项目结构，后续补充后可以扩展为完整案例页，展示创作背景、过程与成果。
          </p>
        </div>

        <div className="mt-10 glass-panel rounded-[32px] p-8 sm:p-10">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[28px] border border-black/8 bg-white/55 p-6">
              <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Slot 01</div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-900">项目内容待补充</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                这里将用于展示未来公开的代表性项目，包括背景、职责、过程与成果。
              </p>
            </div>
            <div className="rounded-[28px] border border-black/8 bg-white/55 p-6">
              <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Slot 02</div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-900">案例结构已预留</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                后续补充内容后，这里可以继续扩展成更完整的项目展示与专题说明。
              </p>
            </div>
            <div className="rounded-[28px] border border-black/8 bg-white/55 p-6">
              <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Slot 03</div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-900">持续更新中</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                目前站点优先建立个人信息与风格基调，项目内容会在之后逐步加入。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="writing" className="section-container pt-28">
        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">Writing</p>
            <h2 className="section-title mt-5">文章内容暂未发布，但写作区已经预留。</h2>
            <p className="section-copy mt-6 max-w-xl">
              之后这里可以逐步加入关于创作、学习、项目复盘和个人观察的文章，让网站从静态展示页变成可以长期更新的内容空间。
            </p>
          </div>

          <div className="glass-panel rounded-[32px] p-5 sm:p-6">
            <div className="space-y-4">
              {[
                "创作学习记录",
                "动画与镜头表达",
                "AI 创作实践与思考",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-[24px] border border-black/8 bg-white/55 px-5 py-5"
                >
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-neutral-400">Plan {index + 1}</div>
                    <div className="mt-2 text-base font-medium text-neutral-900">{item}</div>
                  </div>
                  <div className="text-sm text-neutral-400">待更新</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-container pt-28">
        <div className="glass-panel rounded-[36px] px-8 py-10 sm:px-12 sm:py-14">
          <p className="text-sm uppercase tracking-[0.28em] text-neutral-500">Contact</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            如果你想和我交流创作、合作项目，或者只是打个招呼，欢迎直接联系我。
          </h2>
          <div className="mt-8 grid gap-4 text-sm leading-7 text-neutral-600 sm:grid-cols-2 lg:grid-cols-3">
            {contactItems.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-black/8 bg-white/50 p-5">
                <div className="text-sm text-neutral-500">{item.label}</div>
                {item.href ? (
                  <a href={item.href} className="mt-2 block text-lg font-medium text-neutral-900">
                    {item.value}
                  </a>
                ) : (
                  <div className="mt-2 text-lg font-medium text-neutral-900">{item.value}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
