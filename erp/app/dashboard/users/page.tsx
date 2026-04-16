import { UsersTable } from '@/components/tables/UsersTable'

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">User management</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Users</h1>
        </div>
      </div>

      <UsersTable />
    </div>
  )
}
