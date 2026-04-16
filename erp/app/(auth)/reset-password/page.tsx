import Link from 'next/link'

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/40">
        <h1 className="text-3xl font-semibold text-slate-900">Reset password</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This password reset page is ready for the next implementation phase.
        </p>

        <div className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-slate-700">New password</label>
          <input className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm" type="password" placeholder="New password" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Update password
          </button>
          <Link href="/login" className="text-sm font-medium text-slate-900 underline">
            Back to login
          </Link>
        </div>
      </div>
    </main>
  )
}
