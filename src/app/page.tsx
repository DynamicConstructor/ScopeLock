const features = [
  {
    title: "Track Scope Changes",
    description:
      "Document client requests, project impact, estimated hours, and approval status in one organized workspace.",
  },
  {
    title: "Classify Requests",
    description:
      "Separate in-scope work from out-of-scope changes before unpaid extra work becomes the default.",
  },
  {
    title: "Generate Approval Messages",
    description:
      "Create client-ready language that explains the change, cost impact, timeline impact, and next step.",
  },
  {
    title: "Create Approval Packets",
    description:
      "Prepare clean, printable records for client review, internal tracking, and project documentation.",
  },
];

const stats = [
  { label: "Pending Requests", value: "7" },
  { label: "Pending Approval", value: "$1,850" },
  { label: "Approved Changes", value: "12" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8">
        <nav className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold tracking-tight">ScopeLock</p>
            <p className="text-sm text-slate-400">
              Scope change tracking for freelancers and agencies
            </p>
          </div>

          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#demo" className="hover:text-white">
              Demo
            </a>
            <a
              href="/login"
              className="rounded-full border border-slate-700 px-4 py-2 hover:border-slate-400 hover:text-white"
            >
              Login
            </a>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-300">
              AI-powered scope control for client work
            </div>

            <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl">
              Stop doing unpaid extra work.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              ScopeLock helps freelancers and small agencies document client
              change requests, classify scope impact, and generate clear approval
              language before work begins.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/dashboard"
                className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Launch Demo
              </a>
              <a
                href="#features"
                className="rounded-full border border-slate-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-slate-400"
              >
                View Features
              </a>
            </div>
          </div>

          <div
            id="demo"
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-2xl shadow-black/30"
          >
            <div className="rounded-2xl bg-slate-950 p-5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Project</p>
                  <h2 className="text-2xl font-semibold">
                    Brand Website Redesign
                  </h2>
                </div>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-sm font-medium text-amber-300">
                  Pending Approval
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-4"
                  >
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm font-semibold text-slate-200">
                  Client Request
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  “Can we also add a client portal, invoice downloads, and a
                  booking calendar before launch?”
                </p>

                <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
                  <p className="text-sm font-semibold text-red-200">
                    AI Classification: Out of Scope
                  </p>
                  <p className="mt-2 text-sm leading-6 text-red-100/80">
                    This request adds multiple new deliverables not included in
                    the original website redesign scope.
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <p className="text-sm font-semibold text-emerald-200">
                    Suggested Approval Message
                  </p>
                  <p className="mt-2 text-sm leading-6 text-emerald-100/80">
                    I can complete this as an approved scope change for an
                    additional $1,850 and 5 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="features" className="pb-16">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              MVP Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Built like a real SaaS product.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <h3 className="font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}