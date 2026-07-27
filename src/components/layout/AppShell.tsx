import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Projects", href: "/projects" },
  { name: "Change Requests", href: "/change-requests" },
  { name: "Approvals", href: "/approvals" },
  { name: "Reports", href: "/reports" },
  { name: "AI Analyzer", href: "/scope-analyzer" },
];

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-slate-200 bg-white px-6 py-6 lg:block">
          <Link href="/" className="block">
            <h1 className="text-2xl font-bold tracking-tight">ScopeLock</h1>
            <p className="mt-1 text-sm text-slate-500">
              Scope change control
            </p>
          </Link>

          <nav className="mt-10 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-10 rounded-2xl bg-slate-950 p-5 text-white">
            <p className="text-sm font-semibold">Demo Workspace</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Track client scope changes, approvals, project impact, and AI
              analysis in one place.
            </p>
          </div>
        </aside>

        <main className="flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-4">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Freelancer Workspace
                </p>
                <h2 className="text-xl font-semibold tracking-tight">
                  Project Scope Dashboard
                </h2>
              </div>

              <Link
                href="/"
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 hover:text-slate-950"
              >
                Back to Landing
              </Link>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
        </main>
      </div>
    </div>
  );
}