import { DepartmentsTable } from '@/components/tables/DepartmentsTable'

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Department management</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Departments</h1>
        </div>
      </div>

      <DepartmentsTable />
    </div>
  )
}
