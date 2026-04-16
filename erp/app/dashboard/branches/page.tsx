import { BranchesTable } from '@/components/tables/BranchesTable'

export default function BranchesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Branch management</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Branches</h1>
        </div>
      </div>

      <BranchesTable />
    </div>
  )
}
