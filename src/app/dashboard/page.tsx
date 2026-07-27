export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-950">
      <section className="mx-auto max-w-6xl">
        <a
          href="/"
          className="text-sm font-medium text-slate-600 hover:text-slate-950"
        >
          Back to landing
        </a>

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            ScopeLock Demo
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Project Scope Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600">
            Track projects, client scope changes, approval status, and added revenue.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Active Projects</p>
            <p className="mt-2 text-3xl font-bold">4</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending Requests</p>
            <p className="mt-2 text-3xl font-bold">7</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending Revenue</p>
            <p className="mt-2 text-3xl font-bold">$1,850</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Approved Changes</p>
            <p className="mt-2 text-3xl font-bold">12</p>
          </div>
        </div>
      </section>
    </main>
  );
}
