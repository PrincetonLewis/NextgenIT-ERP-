import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white/95 p-10 shadow-xl shadow-slate-200/50">
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500">ERP Foundation</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">
              Mini ERP core platform
            </h1>
            <p className="mt-4 max-w-2xl leading-8 text-slate-600">
              A clean Next.js app shell with authentication, Prisma schema, dashboard routes, and API scaffolding.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              className="rounded-xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
              href="/login"
            >
              Login
            </Link>
            <Link
              className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
              href="/dashboard"
            >
              Dashboard
            </Link>
          </div>

          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Included modules</p>
            <ul className="space-y-2 text-sm leading-7">
              <li>Authentication and session-based access</li>
              <li>Company profile, branches, departments, roles</li>
              <li>Prisma models for audit logs, notifications, file uploads</li>
              <li>Dashboard shell with sidebar and topbar</li>
              <li>API route structure ready for expansion</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
