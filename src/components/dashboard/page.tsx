import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";

const stats = [
  {
    label: "Active Projects",
    value: "4",
    description: "Client projects currently being tracked.",
  },
  {
    label: "Pending Requests",
    value: "7",
    description: "Scope changes waiting for review or approval.",
  },
  {
    label: "Pending Revenue",
    value: "$1,850",
    description: "Estimated added value awaiting client approval.",
  },
  {
    label: "Approved Changes",
    value: "12",
    description: "Requests approved and documented this month.",
  },
];

const recentRequests = [
  {
    project: "Brand Website Redesign",
    title: "Add client portal and booking calendar",
    classification: "Out of Scope",
    status: "Pending Approval",
    amount: "$1,850",
  },
  {
    project: "Landing Page Build",
    title: "Add three extra revision rounds",
    classification: "Needs Review",
    status: "Draft",
    amount: "$450",
  },
  {
    project: "E-commerce Setup",
    title: "Add abandoned cart email sequence",
    classification: "Out of Scope",
    status: "Approved",
    amount: "$700",
  },
];

export default function DashboardPage() {
  return (
    <AppShell>
      <section>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Dashboard
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Scope change overview
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Review project changes, approval status, and potential added
              revenue before extra work begins.
            </p>
          </div>

          <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            New Change Request
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              description={stat.description}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Recent Requests</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Latest client changes across active projects.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {recentRequests.map((request) => (
                <div
                  key={`${request.project}-${request.title}`}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {request.project}
                      </p>
                      <h3 className="mt-1 font-semibold text-slate-950">
                        {request.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        {request.classification}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {request.status}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                        {request.amount}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">AI Scope Insight</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              ScopeLock identifies whether a client request likely falls inside
              the original project scope, needs review, or should be handled as
              a paid change order.
            </p>

            <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-sm font-semibold">Suggested Message</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                “This request adds new deliverables beyond the original project
                agreement. I can complete it as an approved scope change with an
                updated timeline and cost.”
              </p>
            </div>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}