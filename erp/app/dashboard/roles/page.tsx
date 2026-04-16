import { RolesTable } from '@/components/tables/RolesTable'

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Roles & permissions</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Roles</h1>
        </div>
      </div>

      <RolesTable />
    </div>
  )
}
